import React, { useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
  withRepeat,
  withSequence,
  withDelay,
  Easing,
} from 'react-native-reanimated';
import { useSessionStore } from '../store/sessionStore';
import { Colors } from '../../constants/theme';

export default function SplashScreen() {
  const { restoreSession } = useSessionStore();

  // Logo animation
  const logoOpacity = useSharedValue(0);
  const logoScale = useSharedValue(0.8);

  // Loader animation
  const loaderRotation = useSharedValue(0);
  const loaderOpacity = useSharedValue(0);

  useEffect(() => {
    const initialize = async () => {
      // Animate logo in
      logoOpacity.value = withTiming(1, {
        duration: 800,
        easing: Easing.out(Easing.cubic),
      });
      logoScale.value = withTiming(1, {
        duration: 800,
        easing: Easing.out(Easing.cubic),
      });

      // Animate loader in with delay
      loaderOpacity.value = withDelay(400, withTiming(1, { duration: 600 }));
      loaderRotation.value = withRepeat(
        withSequence(
          withTiming(360, {
            duration: 2000,
            easing: Easing.linear,
          }),
          withTiming(0, { duration: 0 })
        ),
        -1
      );

      await restoreSession();
    };
    initialize();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const logoStyle = useAnimatedStyle(() => ({
    opacity: logoOpacity.value,
    transform: [{ scale: logoScale.value }],
  }));

  const loaderStyle = useAnimatedStyle(() => ({
    opacity: loaderOpacity.value,
    transform: [{ rotate: `${loaderRotation.value}deg` }],
  }));

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#050505', '#0A0A0A', '#050505']}
        locations={[0, 0.5, 1]}
        style={StyleSheet.absoluteFill}
      />

      {/* Subtle texture overlay */}
      <View style={styles.textureOverlay} />

      {/* Logo */}
      <Animated.View style={[styles.logoContainer, logoStyle]}>
        <Image
          source={require('../../assets/park14th.png')}
          style={styles.logo}
          contentFit="contain"
        />
      </Animated.View>

      {/* Premium Loader */}
      <Animated.View style={[styles.loaderContainer, loaderStyle]}>
        <View style={styles.loaderRing}>
          <LinearGradient
            colors={[Colors.gold, Colors.goldMuted, 'transparent']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.loaderGradient}
          />
        </View>
        <View style={[styles.loaderRing, styles.loaderRingInner]}>
          <LinearGradient
            colors={['transparent', Colors.goldMuted, Colors.gold]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.loaderGradient}
          />
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.background,
  },
  textureOverlay: {
    ...StyleSheet.absoluteFillObject,
    opacity: 0.03,
    backgroundColor: 'transparent',
  },
  logoContainer: {
    marginBottom: 60,
  },
  logo: {
    width: 256,
    height: 256,
    opacity: 0.95,
    shadowColor: Colors.gold,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },
  loaderContainer: {
    width: 60,
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loaderRing: {
    position: 'absolute',
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 3,
    borderColor: 'transparent',
    overflow: 'hidden',
  },
  loaderRingInner: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
  },
  loaderGradient: {
    ...StyleSheet.absoluteFillObject,
  },
});
