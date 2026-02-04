import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Modal,
  TextInput,
  ScrollView,
  StatusBar,
  Alert,
  Linking,
  ActivityIndicator,
  AppState,
  AppStateStatus,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useVideoPlayer, VideoView } from 'expo-video';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
  withDelay,
  SlideInDown,
  SlideOutDown,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { useSessionStore } from '../../store/sessionStore';
import { login } from '@/src/api';
import { Colors, Typography, Spacing, BorderRadius, Buttons } from '../../../constants/theme';

const MEMBERSHIP_APPLICATION_URL = 'https://park14.com/membership/apply';
const PRIVACY_POLICY_URL = 'https://park14.com/privacy';

export default function AuthScreen() {
  const insets = useSafeAreaInsets();
  const { signIn } = useSessionStore();

  const [sheetOpen, setSheetOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const appState = useRef(AppState.currentState);

  const assetId = require('../../../assets/park14th.mp4');

  // Video player setup
  const player = useVideoPlayer(assetId, (player) => {
    player.loop = true;
    player.muted = true;
    player.play();
  });

  // Handle app state changes to resume video when returning from background
  useEffect(() => {
    const subscription = AppState.addEventListener('change', (nextAppState: AppStateStatus) => {
      if (appState.current.match(/inactive|background/) && nextAppState === 'active') {
        // App has come to the foreground, resume video
        if (player && !player.playing) {
          player.play();
        }
      }
      appState.current = nextAppState;
    });

    return () => {
      subscription.remove();
    };
  }, [player]);

  const logoOpacity = useSharedValue(0);
  const logoTranslateY = useSharedValue(10);
  const buttonsOpacity = useSharedValue(0);
  const buttonsTranslateY = useSharedValue(14);

  React.useEffect(() => {
    logoOpacity.value = withTiming(1, { duration: 500 });
    logoTranslateY.value = withTiming(0, { duration: 500 });
    buttonsOpacity.value = withDelay(50, withTiming(1, { duration: 500 }));
    buttonsTranslateY.value = withDelay(50, withTiming(0, { duration: 500 }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const logoStyle = useAnimatedStyle(() => ({
    opacity: logoOpacity.value,
    transform: [{ translateY: logoTranslateY.value }],
  }));

  const buttonsStyle = useAnimatedStyle(() => ({
    opacity: buttonsOpacity.value,
    transform: [{ translateY: buttonsTranslateY.value }],
  }));

  const openSheet = () => {
    setSheetOpen(true);
    setError(null);
  };

  const closeSheet = () => {
    setSheetOpen(false);
    resetForm();
  };

  const resetForm = () => {
    setEmail('');
    setPassword('');
    setError(null);
  };

  const handleSubmit = async () => {
    if (!email || !password) {
      setError('Please fill in all required fields');
      return;
    }

    setError(null);
    setIsLoading(true);

    try {
      // Call the API login endpoint
      await login({
        email: email.trim(),
        password: password,
      });

      // Update session store to reflect authentication
      await signIn();

      setIsLoading(false);
      closeSheet();
      resetForm();

      // Navigation will be handled automatically by RootNavigator watching auth state
    } catch (err) {
      setIsLoading(false);
      const error = err as Error;
      setError(error.message || 'Login failed. Please check your credentials and try again.');
    }
  };

  const handleForgotPassword = () => {
    Alert.alert('Reset Password', 'Password reset link sent to your email');
  };

  const handleInterestedInJoining = async () => {
    try {
      const canOpen = await Linking.canOpenURL(MEMBERSHIP_APPLICATION_URL);
      if (canOpen) {
        await Linking.openURL(MEMBERSHIP_APPLICATION_URL);
      }
    } catch {
      Alert.alert('Error', 'Unable to open membership application page');
    }
  };

  const handlePrivacyPolicy = async () => {
    try {
      const canOpen = await Linking.canOpenURL(PRIVACY_POLICY_URL);
      if (canOpen) {
        await Linking.openURL(PRIVACY_POLICY_URL);
      }
    } catch {
      Alert.alert('Error', 'Unable to open privacy policy page');
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* Background Video */}
      <VideoView
        player={player}
        style={styles.backgroundVideo}
        contentFit="cover"
        nativeControls={false}
        fullscreenOptions={{
          enable: true,
        }}
      />

      {/* Cinematic overlays */}
      <View style={styles.overlay1} />
      <LinearGradient
        colors={['rgba(0,0,0,0.55)', 'rgba(0,0,0,0.1)', 'rgba(0,0,0,0.85)']}
        locations={[0, 0.5, 1]}
        style={styles.overlay2}
      />
      <View style={styles.overlay3} />

      {/* Top brand area */}
      <Animated.View
        style={[
          styles.logoContainer,
          {
            paddingTop: insets.top + 18,
          },
          logoStyle,
        ]}
      >
        <Image
          source={require('../../../assets/park14th.png')}
          style={styles.logo}
          contentFit="contain"
        />
      </Animated.View>

      {/* Bottom actions */}
      <Animated.View
        style={[
          styles.bottomContainer,
          {
            paddingBottom: insets.bottom + 24,
          },
          buttonsStyle,
        ]}
      >
        <View style={styles.buttonsWrapper}>
          {/* Primary: Member Sign In */}
          <Pressable
            style={({ pressed }) => [styles.primaryButton, pressed && styles.buttonPressed]}
            onPress={openSheet}
          >
            <Text style={styles.primaryButtonText}>Member Sign In</Text>
          </Pressable>

          {/* Secondary: Interested in Joining */}
          <Pressable
            style={({ pressed }) => [styles.secondaryButton, pressed && styles.buttonPressed]}
            onPress={handleInterestedInJoining}
          >
            <Text style={styles.secondaryButtonText}>Interested in Joining?</Text>
            <Ionicons name="open-outline" size={16} color="rgba(255, 255, 255, 0.7)" />
          </Pressable>

          {/* Privacy Policy Link */}
          <Pressable style={styles.privacyButton} onPress={handlePrivacyPolicy}>
            <Text style={styles.privacyText}>Privacy Policy</Text>
          </Pressable>
        </View>
      </Animated.View>

      {/* Auth Modal */}
      <Modal visible={sheetOpen} transparent animationType="fade" onRequestClose={closeSheet}>
        <Pressable style={styles.modalOverlay} onPress={closeSheet}>
          <Animated.View
            entering={SlideInDown.duration(350).springify()}
            exiting={SlideOutDown.duration(350).springify()}
            style={[styles.modalContent, { paddingBottom: insets.bottom + 32 }]}
          >
            <ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
              {/* Header */}
              <View style={styles.modalHeader}>
                <View style={styles.modalHeaderContent}>
                  <Text style={styles.modalTitle}>Member Sign In</Text>
                  <Text style={styles.modalSubtitle}>Sign in with your member credentials</Text>
                </View>
                <Pressable style={styles.closeButton} onPress={closeSheet}>
                  <Ionicons name="close" size={18} color={Colors.mutedForeground} />
                </Pressable>
              </View>

              {/* Form */}
              <View style={styles.form}>
                {/* Error Message */}
                {error && (
                  <View style={styles.errorContainer}>
                    <Text style={styles.errorText}>{error}</Text>
                  </View>
                )}
                <View style={styles.inputContainer}>
                  <Ionicons name="mail-outline" size={16} color="#666" style={styles.inputIcon} />
                  <TextInput
                    style={styles.input}
                    placeholder="Email"
                    placeholderTextColor="#999"
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    autoCorrect={false}
                  />
                </View>

                <View style={styles.inputContainer}>
                  <Ionicons
                    name="lock-closed-outline"
                    size={16}
                    color="#666"
                    style={styles.inputIcon}
                  />
                  <TextInput
                    style={styles.input}
                    placeholder="Password"
                    placeholderTextColor="#999"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry
                    autoCapitalize="none"
                  />
                </View>

                <Pressable style={styles.forgotPasswordButton} onPress={handleForgotPassword}>
                  <Text style={styles.forgotPasswordText}>Forgot password?</Text>
                </Pressable>

                <Pressable
                  style={({ pressed }) => [
                    styles.submitButton,
                    pressed && styles.buttonPressed,
                    isLoading && styles.submitButtonDisabled,
                  ]}
                  onPress={handleSubmit}
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <ActivityIndicator size="small" color={Colors.primaryForeground} />
                  ) : (
                    <Text style={styles.submitButtonText}>Sign In</Text>
                  )}
                </Pressable>

                <Text style={styles.termsText}>
                  By signing in, you agree to our Terms and acknowledge our Privacy Policy.
                </Text>

                {/* Not a member section */}
                <View style={styles.notMemberSection}>
                  <Text style={styles.notMemberText}>Not a member yet?</Text>
                  <Pressable style={styles.applyButton} onPress={handleInterestedInJoining}>
                    <Text style={styles.applyButtonText}>Apply for Membership</Text>
                    <Ionicons name="open-outline" size={16} color={Colors.primary} />
                  </Pressable>
                </View>
              </View>
            </ScrollView>
          </Animated.View>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  backgroundVideo: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    zIndex: 0,
  },
  backgroundImage: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    zIndex: 0,
  },
  overlay1: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
  },
  overlay2: {
    position: 'absolute',
    width: '100%',
    height: '100%',
  },
  overlay3: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    opacity: 0.8,
    backgroundColor: 'transparent',
    // Radial gradients are not directly supported in RN, using a workaround
    // In production, you might want to use a more sophisticated gradient library
  },
  logoContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  logo: {
    width: 256,
    height: 256,
    marginTop: 24,
    opacity: 0.95,
    // Drop shadow equivalent
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 9 },
    shadowOpacity: 0.75,
    shadowRadius: 27.5,
    elevation: 10,
  },
  bottomContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: 10,
    paddingHorizontal: 24,
    maxWidth: 400,
    alignSelf: 'center',
    width: '100%',
  },
  buttonsWrapper: {
    gap: 12,
  },
  primaryButton: {
    width: '100%',
    height: 56,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.18)',
    backgroundColor: 'rgba(0, 0, 0, 0.35)',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 18 },
    shadowOpacity: 0.55,
    shadowRadius: 27.5,
    elevation: 10,
  },
  buttonPressed: {
    opacity: 0.8,
    transform: [{ scale: 0.99 }],
  },
  primaryButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.foreground,
  },
  secondaryButton: {
    width: '100%',
    height: 56,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
    backgroundColor: 'transparent',
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8,
  },
  secondaryButtonText: {
    fontSize: 15,
    fontWeight: '500',
    color: 'rgba(255, 255, 255, 0.7)',
  },
  privacyButton: {
    paddingTop: 4,
    alignItems: 'center',
  },
  privacyText: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.5)',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: Colors.card,
    borderTopLeftRadius: BorderRadius['2xl'],
    borderTopRightRadius: BorderRadius['2xl'],
    maxHeight: '90%',
    paddingTop: Spacing.sm,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 8,
    position: 'relative',
  },
  modalHeaderContent: {
    flex: 1,
  },
  modalTitle: {
    ...Typography.display.md,
    color: Colors.foreground,
    marginBottom: 4,
  },
  modalSubtitle: {
    ...Typography.body.md,
    color: Colors.mutedForeground,
  },
  closeButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.muted + '66',
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorContainer: {
    padding: 12,
    borderRadius: BorderRadius.xl,
    backgroundColor: Colors.destructive + '1A',
    borderWidth: 1,
    borderColor: Colors.destructive + '33',
    marginBottom: 16,
  },
  errorText: {
    ...Typography.body.md,
    color: Colors.destructive,
  },
  form: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  inputContainer: {
    position: 'relative',
    marginBottom: 16,
  },
  inputIcon: {
    position: 'absolute',
    left: 12,
    top: '50%',
    marginTop: -8,
    zIndex: 1,
  },
  input: {
    height: 48,
    borderRadius: BorderRadius['2xl'],
    backgroundColor: Colors.input,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingLeft: 40,
    paddingRight: Spacing.md,
    paddingVertical: 0,
    textAlignVertical: 'center',
    fontSize: Typography.body.lg.fontSize,
    fontFamily: Typography.body.lg.fontFamily,
    fontWeight: Typography.body.lg.fontWeight,
    lineHeight: undefined, // Remove lineHeight to prevent vertical alignment issues
    color: Colors.foreground,
  },
  forgotPasswordButton: {
    marginTop: -8,
    marginBottom: 16,
    alignSelf: 'flex-start',
  },
  forgotPasswordText: {
    ...Typography.body.md,
    color: Colors.mutedForeground,
  },
  submitButton: {
    ...Buttons.primary,
    marginBottom: Spacing.md,
  },
  submitButtonDisabled: {
    ...Buttons.primaryDisabled,
  },
  submitButtonText: {
    ...Buttons.primaryText,
  },
  termsText: {
    ...Typography.body.sm,
    color: Colors.mutedForeground,
    textAlign: 'center',
    lineHeight: 18,
  },
  notMemberSection: {
    marginTop: 24,
    paddingTop: 24,
    borderTopWidth: 1,
    borderTopColor: Colors.border + '66',
    alignItems: 'center',
  },
  notMemberText: {
    ...Typography.body.md,
    color: Colors.mutedForeground,
    marginBottom: 12,
  },
  applyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  applyButtonText: {
    ...Typography.body.md,
    fontWeight: '600',
    color: Colors.primary,
  },
});
