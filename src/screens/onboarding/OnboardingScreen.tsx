import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Pressable, Image } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { useSessionStore } from '../../store/sessionStore';
import { onboardingSlides } from './onboardingData';
import { Fonts } from '../../../constants/theme';

export default function OnboardingScreen() {
  const { setHasOnboarded } = useSessionStore();
  const insets = useSafeAreaInsets();
  const [index, setIndex] = useState(0);

  // Use fonts from theme (loaded at root level)
  const displayFont = Fonts.display;
  const displayFontRegular = Fonts.displayRegular;
  const bodyFont = Fonts.body;

  const current = onboardingSlides[index];
  const isLast = index === onboardingSlides.length - 1;

  // Background animation values
  const bgOpacity = useSharedValue(1);
  const bgScale = useSharedValue(1);

  // Text animation values
  const textOpacity = useSharedValue(1);
  const textTranslateY = useSharedValue(0);

  // Card overlay animation values
  const cardOpacity = useSharedValue(0);
  const cardTranslateY = useSharedValue(14);

  // Logo animation values
  const logoOpacity = useSharedValue(0);
  const logoTranslateY = useSharedValue(-6);

  // Update animations when index changes
  useEffect(() => {
    // Reset and animate in
    bgOpacity.value = 0;
    bgScale.value = 1.01;
    textOpacity.value = 0;
    textTranslateY.value = 8;
    cardOpacity.value = 0;
    cardTranslateY.value = 14;

    // Background animation (450ms with custom easing)
    bgOpacity.value = withTiming(1, {
      duration: 450,
      easing: Easing.bezier(0.22, 1, 0.36, 1),
    });
    bgScale.value = withTiming(1, {
      duration: 450,
      easing: Easing.bezier(0.22, 1, 0.36, 1),
    });

    // Text animation (280ms with custom easing)
    textOpacity.value = withTiming(1, {
      duration: 280,
      easing: Easing.bezier(0.22, 1, 0.36, 1),
    });
    textTranslateY.value = withTiming(0, {
      duration: 280,
      easing: Easing.bezier(0.22, 1, 0.36, 1),
    });

    // Card overlay animation (500ms with custom easing, only if showCardOverlay)
    if (current.showCardOverlay) {
      cardOpacity.value = withTiming(1, {
        duration: 500,
        easing: Easing.bezier(0.22, 1, 0.36, 1),
      });
      cardTranslateY.value = withTiming(0, {
        duration: 500,
        easing: Easing.bezier(0.22, 1, 0.36, 1),
      });
    } else {
      cardOpacity.value = 0;
      cardTranslateY.value = 14;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, current.showCardOverlay]);

  // Logo animation on mount
  useEffect(() => {
    logoOpacity.value = withTiming(1, {
      duration: 350,
      easing: Easing.bezier(0.22, 1, 0.36, 1),
    });
    logoTranslateY.value = withTiming(0, {
      duration: 350,
      easing: Easing.bezier(0.22, 1, 0.36, 1),
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const goNext = () => {
    if (!isLast) {
      setIndex((i) => i + 1);
    } else {
      setHasOnboarded(true);
    }
  };

  const goToSlide = (targetIndex: number) => {
    if (targetIndex >= 0 && targetIndex < onboardingSlides.length) {
      setIndex(targetIndex);
    }
  };

  // Background animated style
  const bgStyle = useAnimatedStyle(() => ({
    opacity: bgOpacity.value,
    transform: [{ scale: bgScale.value }],
  }));

  // Text animated style
  const textStyle = useAnimatedStyle(() => ({
    opacity: textOpacity.value,
    transform: [{ translateY: textTranslateY.value }],
  }));

  // Card overlay animated style
  const cardStyle = useAnimatedStyle(() => ({
    opacity: cardOpacity.value,
    transform: [{ translateY: cardTranslateY.value }],
  }));

  // Logo animated style
  const logoStyle = useAnimatedStyle(() => ({
    opacity: logoOpacity.value,
    transform: [{ translateY: logoTranslateY.value }],
  }));

  return (
    <View style={styles.container}>
      {/* Background Image */}
      <Animated.View style={[styles.backgroundContainer, bgStyle]}>
        <Image source={{ uri: current.image }} style={styles.backgroundImage} resizeMode="cover" />

        {/* Cinematic scrims */}
        <LinearGradient
          colors={['rgba(0,0,0,0.72)', 'rgba(0,0,0,0.16)', 'rgba(0,0,0,0.86)', 'rgba(0,0,0,1)']}
          locations={[0, 0.4, 0.78, 1]}
          style={StyleSheet.absoluteFill}
        />

        {/* Premium texture overlay */}
        <View style={styles.textureOverlay} />
      </Animated.View>

      {/* Header (logo) */}
      <View style={[styles.logoContainer, { paddingTop: insets.top + 18 }]}>
        <Animated.Image
          source={require('../../../assets/park14th.png')}
          style={[styles.logo, logoStyle]}
          resizeMode="contain"
        />
      </View>

      {/* Content container */}
      <View style={styles.swipeContainer}>
        {/* Page 3 overlay card */}
        {current.showCardOverlay && (
          <Animated.View style={[styles.cardOverlay, cardStyle]}>
            <View style={styles.membershipCard}>
              <View style={styles.cardHeader}>
                <View>
                  <Text style={[styles.cardEyebrow, { fontFamily: bodyFont }]}>THE PARK</Text>
                  <Text style={[styles.cardTitle, { fontFamily: displayFontRegular }]}>
                    Membership Pass
                  </Text>
                </View>
                <View style={styles.goldBadge}>
                  <Text style={[styles.goldBadgeText, { fontFamily: bodyFont }]}>Gold</Text>
                </View>
              </View>

              <View style={styles.cardContent}>
                <View style={styles.cardContentRow}>
                  <View>
                    <Text style={[styles.cardLabel, { fontFamily: bodyFont }]}>Member</Text>
                    <Text style={[styles.cardMemberName, { fontFamily: displayFont }]}>Julian</Text>
                  </View>
                  <View style={styles.qrPlaceholder}>
                    <Text style={[styles.qrText, { fontFamily: bodyFont }]}>QR</Text>
                  </View>
                </View>

                <View style={styles.cardFooter}>
                  <Text style={[styles.cardFooterText, { fontFamily: bodyFont }]}>
                    Priority entry • Digital tickets
                  </Text>
                  <View style={styles.goldLine} />
                </View>
              </View>

              <View style={styles.cardActions}>
                <Text style={[styles.cardActionText, { fontFamily: bodyFont }]}>
                  Swipe for perks
                </Text>
                <Text style={[styles.cardActionText, { fontFamily: bodyFont }]}>
                  Tap to check-in
                </Text>
              </View>
            </View>
          </Animated.View>
        )}

        {/* Bottom content */}
        <View style={[styles.bottomContent, { paddingBottom: insets.bottom + 28 }]}>
          <View style={styles.contentWrapper}>
            <Text style={[styles.eyebrow, { fontFamily: bodyFont }]}>{current.eyebrow}</Text>

            <Animated.View style={textStyle}>
              <Text style={[styles.title, { fontFamily: displayFont }]}>{current.title}</Text>
              <Text style={[styles.description, { fontFamily: bodyFont }]}>
                {current.description}
              </Text>
            </Animated.View>

            {/* Pager + Next */}
            <View style={styles.controls}>
              <View style={styles.pagination}>
                {onboardingSlides.map((_, i) => {
                  const active = i === index;
                  return (
                    <Pressable key={i} onPress={() => goToSlide(i)} style={styles.paginationButton}>
                      <View style={[styles.paginationDot, active && styles.paginationDotActive]} />
                    </Pressable>
                  );
                })}
              </View>

              <Pressable
                onPress={goNext}
                style={({ pressed }) => [styles.nextButton, pressed && styles.nextButtonPressed]}
              >
                <Ionicons name="chevron-forward" size={24} color="#FFFFFF" />
              </Pressable>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  backgroundContainer: {
    ...StyleSheet.absoluteFillObject,
  },
  backgroundImage: {
    ...StyleSheet.absoluteFillObject,
    width: '100%',
    height: '100%',
  },
  textureOverlay: {
    ...StyleSheet.absoluteFillObject,
    opacity: 0.08,
    // Radial gradients approximated with multiple overlays
    backgroundColor: 'transparent',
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
    height: 128,
    width: 'auto',
    aspectRatio: 1,
    opacity: 0.95,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 9 },
    shadowOpacity: 0.75,
    shadowRadius: 27.5,
    elevation: 10,
  },
  swipeContainer: {
    flex: 1,
    zIndex: 10,
  },
  cardOverlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: '18%',
    paddingHorizontal: 24,
    zIndex: 20,
  },
  membershipCard: {
    maxWidth: 420,
    alignSelf: 'center',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
    backgroundColor: 'rgba(0, 0, 0, 0.35)',
    overflow: 'hidden',
    // Backdrop blur effect approximated
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.55,
    shadowRadius: 35,
    elevation: 10,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    padding: 20,
  },
  cardEyebrow: {
    fontSize: 11,
    letterSpacing: 0.22,
    color: 'rgba(255, 255, 255, 0.7)',
    textTransform: 'uppercase',
  },
  cardTitle: {
    marginTop: 4,
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 18,
    lineHeight: 22,
  },
  goldBadge: {
    borderRadius: 9999,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  goldBadgeText: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  cardContent: {
    marginHorizontal: 20,
    marginBottom: 20,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    backgroundColor: 'rgba(255, 215, 0, 0.15)',
    padding: 16,
  },
  cardContentRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardLabel: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.7)',
  },
  cardMemberName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    marginTop: 4,
  },
  qrPlaceholder: {
    width: 48,
    height: 48,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  qrText: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  cardFooter: {
    marginTop: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardFooterText: {
    fontSize: 11,
    letterSpacing: 0.5,
    color: 'rgba(255, 255, 255, 0.55)',
  },
  goldLine: {
    width: 64,
    height: 2,
    borderRadius: 1,
    backgroundColor: 'rgba(255, 215, 0, 0.7)',
  },
  cardActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  cardActionText: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.55)',
  },
  bottomContent: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: 10,
    paddingHorizontal: 24,
  },
  contentWrapper: {
    maxWidth: 520,
    alignSelf: 'center',
    width: '100%',
  },
  eyebrow: {
    fontSize: 12,
    letterSpacing: 0.25,
    color: 'rgba(255, 255, 255, 0.65)',
    textTransform: 'uppercase',
    marginBottom: 12,
  },
  title: {
    fontSize: 34,
    lineHeight: 36,
    letterSpacing: -0.5,
    color: '#FFFFFF',
    fontWeight: '700',
    marginBottom: 12,
  },
  description: {
    fontSize: 15,
    lineHeight: 22,
    color: 'rgba(255, 255, 255, 0.7)',
    maxWidth: '95%',
  },
  controls: {
    marginTop: 32,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  pagination: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  paginationButton: {
    padding: 4,
  },
  paginationDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
  },
  paginationDotActive: {
    width: 32,
    backgroundColor: '#FFD700',
  },
  nextButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.55,
    shadowRadius: 17.5,
    elevation: 10,
  },
  nextButtonPressed: {
    transform: [{ scale: 0.98 }],
  },
});
