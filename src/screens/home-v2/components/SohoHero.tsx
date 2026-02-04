import React from 'react';
import { View, Text, StyleSheet, Dimensions, Pressable } from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
  withDelay,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { Typography, Buttons } from '../../../../constants/theme';
import { currentUser } from '../../../data/mockData';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
const HERO_HEIGHT = SCREEN_HEIGHT * 0.28;

interface SohoHeroProps {
  onBookTable: () => void;
  onConcierge: () => void;
}

export const SohoHero: React.FC<SohoHeroProps> = ({ onBookTable, onConcierge }) => {
  const opacity = useSharedValue(0);
  const translateY = useSharedValue(6);
  const cardOpacity = useSharedValue(0);
  const cardTranslateY = useSharedValue(10);

  React.useEffect(() => {
    opacity.value = withTiming(1, { duration: 350 });
    translateY.value = withTiming(0, { duration: 350 });
    cardOpacity.value = withDelay(80, withTiming(1, { duration: 300 }));
    cardTranslateY.value = withDelay(80, withTiming(0, { duration: 300 }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const heroStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }],
  }));

  const cardStyle = useAnimatedStyle(() => ({
    opacity: cardOpacity.value,
    transform: [{ translateY: cardTranslateY.value }],
  }));

  return (
    <Animated.View style={[styles.container, heroStyle]}>
      {/* HERO IMAGE AREA */}
      <View style={styles.heroImageContainer}>
        <Image
          source={require('../../../../assets/images/hero-background.png')}
          style={styles.heroImage}
          contentFit="cover"
        />

        {/* Overlays */}
        <LinearGradient
          colors={['rgba(0,0,0,0.1)', 'rgba(0,0,0,0.25)', 'rgba(0,0,0,0.65)']}
          locations={[0, 0.5, 1]}
          style={styles.overlay1}
        />
        <LinearGradient
          colors={['rgba(5,5,5,0.55)', 'transparent', 'transparent']}
          locations={[0, 0.5, 1]}
          style={styles.overlay2}
        />
      </View>

      {/* FLOATING CARD */}
      <View style={styles.cardContainer}>
        <Animated.View style={[styles.card, cardStyle]}>
          {/* Blur background */}
          <BlurView intensity={40} tint="dark" style={styles.blurBackground} />

          {/* Semi-transparent overlay for additional depth */}
          <View style={styles.blurOverlay} />

          {/* Glass highlight */}
          <LinearGradient
            colors={['rgba(255,255,255,0.05)', 'rgba(255,255,255,0.01)', 'rgba(255,255,255,0.00)']}
            locations={[0, 0.28, 0.6]}
            style={styles.glassHighlight}
          />

          {/* Header row */}
          <View style={styles.headerRow}>
            <Text style={styles.headerText}>Your night starts here</Text>
            <View style={styles.memberBadge}>
              <Text style={styles.memberBadgeText}>Member • {currentUser.tier || 'Gold'}</Text>
            </View>
          </View>

          {/* Name */}
          <Text style={styles.nameText}>{currentUser.firstName}</Text>

          {/* CTAs */}
          <View style={styles.ctaContainer}>
            <Pressable
              style={({ pressed }) => [styles.primaryButton, pressed && styles.buttonPressed]}
              onPress={onBookTable}
            >
              <Text style={styles.primaryButtonText}>Book a table</Text>
            </Pressable>

            <Pressable
              style={({ pressed }) => [styles.secondaryButton, pressed && styles.buttonPressed]}
              onPress={onConcierge}
            >
              <Ionicons name="headset-outline" size={16} color="#D4AF37" />
              <Text style={styles.secondaryButtonText}>Concierge</Text>
            </Pressable>
          </View>

          {/* Microcopy */}
          <Text style={styles.microcopy}>
            Your concierge is here for special requests & assistance.
          </Text>
        </Animated.View>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: -16,
    marginTop: -48,
  },
  heroImageContainer: {
    height: HERO_HEIGHT,
    width: SCREEN_WIDTH + 32, // Full screen width + negative margins compensation
    overflow: 'hidden',
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    alignSelf: 'stretch', // Ensure it spans full width
  },
  heroImage: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    marginTop: 30,
  },
  overlay1: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  overlay2: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  cardContainer: {
    paddingHorizontal: 16,
    marginTop: -40,
    paddingBottom: 32,
  },
  card: {
    borderRadius: 24,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    backgroundColor: 'transparent',
    paddingHorizontal: 16,
    paddingVertical: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 18 },
    shadowOpacity: 0.35,
    shadowRadius: 50,
    elevation: 20,
    overflow: 'hidden', // Required for BlurView border radius
  },
  blurBackground: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 24,
  },
  blurOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
    borderRadius: 24,
  },
  glassHighlight: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: 24,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  headerText: {
    fontSize: 11,
    color: 'rgba(255, 255, 255, 0.6)',
  },
  memberBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
  },
  memberBadgeText: {
    fontSize: 10,
    color: 'rgba(255, 255, 255, 0.7)',
  },
  nameText: {
    ...Typography.heading.h2,
    marginTop: 6,
    marginBottom: 12,
  },
  ctaContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 8,
  },
  primaryButton: {
    ...Buttons.primary,
    flexGrow: 1,
    flexShrink: 1,
    flexBasis: 0,
    height: 44,
  },
  secondaryButton: {
    height: 44,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.35)',
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    gap: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.35,
    shadowRadius: 30,
    elevation: 12,
    paddingHorizontal: 16,
  },
  buttonPressed: {
    opacity: 0.8,
    transform: [{ scale: 0.99 }],
  },
  primaryButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000000',
  },
  secondaryButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#D4AF37',
  },
  microcopy: {
    fontSize: 11,
    color: 'rgba(255, 255, 255, 0.55)',
    marginTop: 8,
  },
});
