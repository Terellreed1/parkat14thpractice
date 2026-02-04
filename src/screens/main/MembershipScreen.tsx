import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Modal, Dimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import Animated, {
  FadeInDown,
  FadeIn,
  useReducedMotion,
  useAnimatedStyle,
  withTiming,
  useDerivedValue,
  useSharedValue,
  withSpring,
  interpolate,
  Extrapolation,
} from 'react-native-reanimated';
import { Gesture, GestureDetector, GestureHandlerRootView } from 'react-native-gesture-handler';
import {
  ChevronLeft,
  Star,
  Crown,
  ChevronDown,
  Check,
  Car,
  Wind,
  Building,
  DoorClosed,
  Wine,
  Music,
  Utensils,
  Shirt,
  Sparkles,
  Phone,
  Users,
  Calendar,
  Maximize2,
} from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import QRCode from 'react-native-qrcode-svg';
import { Colors, Typography } from '@/src/utils/theme';
import { currentUser, membershipTiers } from '@/src/data/mockData';
import { getRefreshToken } from '@/src/api/tokenStore';

// Icon mapping for amenities
const amenityIcons: Record<string, React.ComponentType<any>> = {
  car: Car,
  shirt: Shirt,
  wind: Wind,
  building: Building,
  'door-closed': DoorClosed,
  wine: Wine,
  music: Music,
  utensils: Utensils,
  users: Users,
  calendar: Calendar,
  crown: Crown,
  sparkles: Sparkles,
};

const membershipAmenities = [
  {
    id: 'drinks',
    icon: 'wine',
    name: '3 Free Drinks Every Day',
    description: 'Included with membership',
  },
  {
    id: 'exclusive-events',
    icon: 'crown',
    name: 'Exclusive Events (Big Premiere Events)',
    description: 'Member-only experiences & premieres',
  },
  {
    id: 'discounted-brunch',
    icon: 'calendar',
    name: 'Discounted Brunch',
    description: 'Member pricing on brunch',
  },
  {
    id: 'networking',
    icon: 'users',
    name: 'Networking events',
    description: 'Curated networking & meetups',
  },
  {
    id: 'coworking',
    icon: 'building',
    name: 'Coworking space',
    description: 'Tuesday–Friday: 10am–6pm • Friday closes 4pm',
  },
  {
    id: 'dinner-thursday',
    icon: 'utensils',
    name: 'Complimentary dinner Thursdays',
    description: 'First 400 to get a table',
  },
];

const tierGradients: Record<string, readonly [string, string]> = {
  Guest: ['#71717A', '#52525B'] as const,
  Bronze: ['#CD7F32', '#8B4513'] as const,
  Silver: ['#E2E8F0', '#64748B'] as const,
  Gold: ['#FFD700', '#B8860B'] as const,
};

// Animated chevron component for tier cards
function AnimatedChevron({ isExpanded }: { isExpanded: boolean }) {
  const rotation = useDerivedValue(() => {
    return withTiming(isExpanded ? 180 : 0, { duration: 200 });
  }, [isExpanded]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotation.value}deg` }],
  }));

  return (
    <Animated.View style={animatedStyle}>
      <ChevronDown size={20} color={Colors.mutedForeground} />
    </Animated.View>
  );
}

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CARD_WIDTH = SCREEN_WIDTH - 32;

// 3D Flippable Card Component
function RotatableCard({
  frontContent,
  backContent,
  gradient,
}: {
  frontContent: React.ReactNode;
  backContent: React.ReactNode;
  gradient: readonly [string, string];
}) {
  const rotateX = useSharedValue(0);
  const rotateY = useSharedValue(0);
  const scale = useSharedValue(1);
  const isFlipped = useSharedValue(false);
  const flipProgress = useSharedValue(0); // 0 = front, 180 = back

  const panGesture = Gesture.Pan()
    .onBegin(() => {
      scale.value = withSpring(1.02, { damping: 15 });
    })
    .onUpdate((event) => {
      // Map translation to rotation (limited range)
      rotateY.value = interpolate(event.translationX, [-150, 150], [-15, 15], Extrapolation.CLAMP);
      rotateX.value = interpolate(event.translationY, [-150, 150], [15, -15], Extrapolation.CLAMP);
    })
    .onEnd(() => {
      // Spring back to center
      rotateX.value = withSpring(0, { damping: 15, stiffness: 150 });
      rotateY.value = withSpring(0, { damping: 15, stiffness: 150 });
      scale.value = withSpring(1, { damping: 15 });
    });

  const tapGesture = Gesture.Tap()
    .numberOfTaps(2)
    .onEnd(() => {
      isFlipped.value = !isFlipped.value;
      flipProgress.value = withSpring(isFlipped.value ? 180 : 0, {
        damping: 15,
        stiffness: 80,
      });
    });

  const gesture = Gesture.Simultaneous(panGesture, tapGesture);

  const frontAnimatedStyle = useAnimatedStyle(() => {
    const totalRotateY = flipProgress.value + rotateY.value;
    return {
      transform: [
        { perspective: 1000 },
        { rotateX: `${rotateX.value}deg` },
        { rotateY: `${totalRotateY}deg` },
        { scale: scale.value },
      ],
      backfaceVisibility: 'hidden' as const,
      opacity: flipProgress.value < 90 ? 1 : 0,
    };
  });

  const backAnimatedStyle = useAnimatedStyle(() => {
    const totalRotateY = flipProgress.value + rotateY.value + 180;
    return {
      transform: [
        { perspective: 1000 },
        { rotateX: `${rotateX.value}deg` },
        { rotateY: `${totalRotateY}deg` },
        { scale: scale.value },
      ],
      backfaceVisibility: 'hidden' as const,
      opacity: flipProgress.value >= 90 ? 1 : 0,
    };
  });

  // Dynamic shine effect based on rotation
  const shineStyle = useAnimatedStyle(() => {
    const shineX = interpolate(rotateY.value, [-15, 15], [100, 0]);
    const shineOpacity = interpolate(
      Math.abs(rotateY.value) + Math.abs(rotateX.value),
      [0, 15],
      [0, 0.3]
    );
    return {
      left: `${shineX}%`,
      opacity: shineOpacity,
    };
  });

  return (
    <GestureDetector gesture={gesture}>
      <View style={styles.cardWrapper}>
        {/* Front of card */}
        <Animated.View style={[styles.cardFace, frontAnimatedStyle]}>
          <LinearGradient
            colors={[...gradient]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.memberCard}
          >
            {frontContent}
            <Animated.View style={[styles.cardShine, shineStyle]} pointerEvents="none" />
          </LinearGradient>
        </Animated.View>

        {/* Back of card */}
        <Animated.View style={[styles.cardFace, styles.cardBack, backAnimatedStyle]}>
          <LinearGradient
            colors={[gradient[1], gradient[0]]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.memberCard}
          >
            {backContent}
            <Animated.View style={[styles.cardShine, shineStyle]} pointerEvents="none" />
          </LinearGradient>
        </Animated.View>
      </View>
    </GestureDetector>
  );
}

export default function MembershipScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();
  const reduceMotion = useReducedMotion();

  const [refreshToken, setRefreshToken] = useState<string | null>(null);
  const [expandedTier, setExpandedTier] = useState<string | null>(null);
  const [showAmenities, setShowAmenities] = useState(false);
  const [showBarcodeModal, setShowBarcodeModal] = useState(false);

  // Load refresh token on mount
  React.useEffect(() => {
    getRefreshToken().then(setRefreshToken);
  }, []);

  // Filter out free tiers - all memberships are paid
  const paidTiers = membershipTiers.filter((tier) => tier.price > 0);

  const activeTier = paidTiers.find((t) => t.name === currentUser.tier) ?? paidTiers[0];
  const activeGradient = tierGradients[activeTier?.name || 'Gold'] || tierGradients.Gold;

  const toggleTier = (tierId: string) => {
    setExpandedTier(expandedTier === tierId ? null : tierId);
  };

  const handleShowBarcode = () => {
    setShowBarcodeModal(true);
  };

  const handleCallConcierge = () => {
    // Navigate to concierge or show contact info
  };

  // QR code value is the refresh token
  const qrValue = refreshToken || '';

  const AnimatedView = reduceMotion ? View : Animated.View;

  // Animated rotation for amenities chevron
  const amenitiesRotation = useDerivedValue(() => {
    return withTiming(showAmenities ? 180 : 0, { duration: 200 });
  }, [showAmenities]);

  const amenitiesChevronStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${amenitiesRotation.value}deg` }],
  }));

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <View style={[styles.container, { paddingTop: insets.top }]}>
        {/* Header */}
        <View style={styles.header}>
          <Pressable onPress={() => navigation.goBack()} style={styles.backButton}>
            <ChevronLeft size={20} color={Colors.foreground} />
          </Pressable>
          <View style={styles.headerText}>
            <Text style={styles.headerTitle}>Membership</Text>
            <Text style={styles.headerSubtitle}>Your digital pass & perks</Text>
          </View>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: insets.bottom + 24 }}
        >
          {/* Digital Card - 3D Flippable */}
          <AnimatedView
            entering={reduceMotion ? undefined : FadeInDown.delay(0).duration(350)}
            style={styles.cardContainer}
          >
            <RotatableCard
              gradient={activeGradient}
              frontContent={
                <>
                  {/* Card Header */}
                  <View style={styles.cardHeader}>
                    <View>
                      <Text style={styles.cardEyebrow}>The Park</Text>
                      <Text style={styles.cardTitle}>Membership</Text>
                    </View>
                    <View style={styles.cardBadgeRow}>
                      <View style={styles.tierPill}>
                        <Text style={styles.tierPillText}>{currentUser.tier}</Text>
                      </View>
                      <Crown size={24} color="rgba(0,0,0,0.7)" />
                    </View>
                  </View>

                  {/* Member Name */}
                  <View style={styles.memberNameContainer}>
                    <View style={styles.memberNamePill}>
                      <Text style={styles.memberLabel}>Member</Text>
                      <Text style={styles.memberName}>{currentUser.name}</Text>
                    </View>
                  </View>

                  {/* Card Footer */}
                  <View style={styles.cardFooter}>
                    <View style={styles.cardFooterLeft}>
                      <Text style={styles.passIdLabel}>Pass ID</Text>
                      <Text style={styles.passIdValue}>
                        PARK-{String(currentUser.id ?? '0001').padStart(4, '0')}
                      </Text>
                    </View>
                  </View>

                  {/* Flip hint */}
                  <Text style={styles.flipHint}>Double tap to flip</Text>
                </>
              }
              backContent={
                <View style={styles.cardBackContent}>
                  <View style={styles.cardBackCenter}>
                    {/* QR Code */}
                    <View style={styles.qrBackContainer}>
                      {qrValue ? (
                        <QRCode value={qrValue} size={120} backgroundColor="#FFF" color="#000" />
                      ) : (
                        <View style={styles.qrPlaceholder}>
                          <Text style={styles.qrPlaceholderText}>No QR Code</Text>
                        </View>
                      )}
                    </View>

                    {/* Scan instructions */}
                    <Text style={styles.scanTitle}>Scan for Entry</Text>
                    <Text style={styles.scanSubtitle}>Present this QR code at the door</Text>
                  </View>

                  {/* Flip hint */}
                  <Text style={styles.flipHint}>Double tap to flip</Text>
                </View>
              }
            />
          </AnimatedView>

          {/* Barcode Modal */}
          <Modal
            visible={showBarcodeModal}
            transparent
            animationType="fade"
            onRequestClose={() => setShowBarcodeModal(false)}
          >
            <Pressable style={styles.modalOverlay} onPress={() => setShowBarcodeModal(false)}>
              <Pressable style={styles.modalContent} onPress={(e) => e.stopPropagation()}>
                <View style={styles.modalHeader}>
                  <Text style={styles.modalTitle}>Membership QR Code</Text>
                  <Pressable
                    onPress={() => setShowBarcodeModal(false)}
                    style={styles.modalCloseButton}
                  >
                    <ChevronLeft size={16} color={Colors.foreground} />
                  </Pressable>
                </View>

                {/* Full-size QR Code */}
                <View style={styles.qrContainer}>
                  {qrValue ? (
                    <QRCode value={qrValue} size={180} backgroundColor="#FFF" color="#000" />
                  ) : (
                    <Text style={styles.qrValueText}>No token available</Text>
                  )}
                </View>

                <View style={styles.modalInstructions}>
                  <View style={styles.instructionRow}>
                    <View style={styles.instructionDot} />
                    <Text style={styles.instructionText}>Present at entrance for scanning</Text>
                  </View>
                  <View style={styles.instructionRow}>
                    <View style={styles.instructionDot} />
                    <Text style={styles.instructionText}>Works for event check-ins</Text>
                  </View>
                  <View style={styles.instructionRow}>
                    <View style={styles.instructionDot} />
                    <Text style={styles.instructionText}>Adjust brightness if needed</Text>
                  </View>
                </View>

                <Pressable style={styles.modalCloseBtn} onPress={() => setShowBarcodeModal(false)}>
                  <Text style={styles.modalCloseBtnText}>Close</Text>
                </Pressable>
              </Pressable>
            </Pressable>
          </Modal>

          {/* Show Barcode CTA */}
          <View style={styles.ctaContainer}>
            <Pressable style={styles.showBarcodeButton} onPress={handleShowBarcode}>
              <LinearGradient
                colors={['#FFD700', '#B8860B']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.showBarcodeGradient}
              >
                <Maximize2 size={20} color={Colors.primaryForeground} />
                <Text style={styles.showBarcodeText}>Show QR Code for Entry</Text>
              </LinearGradient>
            </Pressable>
            <Text style={styles.ctaHint}>Present this QR Code at the door for quick entry.</Text>
          </View>

          {/* Amenities Section */}
          <View style={styles.section}>
            <Pressable
              onPress={() => setShowAmenities(!showAmenities)}
              style={styles.expandableCard}
            >
              <View style={styles.expandableHeader}>
                <View style={[styles.iconBox, styles.iconBoxPrimary]}>
                  <Sparkles size={20} color={Colors.primary} />
                </View>
                <View style={styles.expandableInfo}>
                  <Text style={styles.expandableTitle}>Amenities with Membership</Text>
                  <Text style={styles.expandableSubtitle}>Included with your membership</Text>
                </View>
                <Animated.View style={amenitiesChevronStyle}>
                  <ChevronDown size={20} color={Colors.mutedForeground} />
                </Animated.View>
              </View>
            </Pressable>

            {showAmenities && (
              <AnimatedView entering={FadeIn.duration(200)} style={styles.amenitiesGrid}>
                {membershipAmenities.map((amenity) => {
                  const IconComponent = amenityIcons[amenity.icon] || Sparkles;
                  return (
                    <View key={amenity.id} style={styles.amenityCard}>
                      <IconComponent size={20} color={Colors.primary} />
                      <Text style={styles.amenityName}>{amenity.name}</Text>
                      <Text style={styles.amenityDescription}>{amenity.description}</Text>
                    </View>
                  );
                })}
              </AnimatedView>
            )}
          </View>

          {/* Membership Tiers */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Membership Tiers</Text>
              <Text style={styles.sectionMeta}>47 visits this year</Text>
            </View>

            {paidTiers.map((tier, index) => {
              const isCurrent = tier.name === currentUser.tier;
              const isExpanded = expandedTier === tier.id;
              const currentTierIndex = paidTiers.findIndex((t) => t.name === currentUser.tier);
              const isHigherTier = index > currentTierIndex;
              const gradient = tierGradients[tier.name] || tierGradients.Gold;

              return (
                <AnimatedView
                  key={tier.id}
                  entering={
                    reduceMotion ? undefined : FadeInDown.delay(60 + index * 70).duration(350)
                  }
                  style={[styles.tierCard, isCurrent && styles.tierCardCurrent]}
                >
                  {/* Tier Header */}
                  <Pressable onPress={() => toggleTier(tier.id)} style={styles.tierHeader}>
                    <LinearGradient
                      colors={[...gradient]}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 1 }}
                      style={styles.tierIconBox}
                    >
                      <Star size={20} color="rgba(0,0,0,0.85)" />
                    </LinearGradient>

                    <View style={styles.tierInfo}>
                      <View style={styles.tierNameRow}>
                        <Text style={styles.tierName}>{tier.name}</Text>
                        {isCurrent && (
                          <View style={styles.currentBadge}>
                            <Text style={styles.currentBadgeText}>Current</Text>
                          </View>
                        )}
                      </View>
                      <View style={styles.tierPriceRow}>
                        <Text style={styles.tierPrice}>{tier.priceLabel}</Text>
                        {tier.billingCycle && (
                          <Text style={styles.tierBilling}>billed {tier.billingCycle}</Text>
                        )}
                      </View>
                    </View>

                    <AnimatedChevron isExpanded={isExpanded} />
                  </Pressable>

                  {/* Expandable Perks */}
                  {isExpanded && (
                    <AnimatedView entering={FadeIn.duration(200)} style={styles.tierExpanded}>
                      <Text style={styles.tierDescription}>{tier.description}</Text>

                      {/* Guest Limits Info */}
                      <View style={styles.guestLimitsRow}>
                        <View style={[styles.guestBadge, styles.guestBadgeGold]}>
                          <Users size={12} color={Colors.gold} />
                          <Text style={[styles.guestBadgeText, { color: Colors.gold }]}>
                            3 guests per event
                          </Text>
                        </View>
                        <View style={[styles.guestBadge, styles.guestBadgePrimary]}>
                          <Wine size={12} color={Colors.primary} />
                          <Text style={[styles.guestBadgeText, { color: Colors.primary }]}>
                            8 guests with bottle service
                          </Text>
                        </View>
                      </View>

                      {/* Perks List */}
                      <View style={styles.perksList}>
                        {tier.perks.map((perk, perkIndex) => (
                          <View key={perkIndex} style={styles.perkItem}>
                            <View style={styles.perkCheck}>
                              <Check size={12} color={Colors.primary} />
                            </View>
                            <View style={styles.perkContent}>
                              <Text style={styles.perkTitle}>{perk.title}</Text>
                              <Text style={styles.perkDescription}>{perk.description}</Text>
                            </View>
                          </View>
                        ))}
                      </View>

                      {/* Partner Restaurant Access */}
                      {isHigherTier && (
                        <View style={styles.partnerAccess}>
                          <Text style={styles.partnerAccessTitle}>Unlocks Partner Access</Text>
                          <Text style={styles.partnerAccessText}>
                            Free drinks & perks at partner restaurants across the city
                          </Text>
                        </View>
                      )}

                      {/* Contact Concierge for Upgrades */}
                      {!isCurrent && (
                        <View style={styles.upgradeSection}>
                          <Text style={styles.upgradeHint}>Interested in {tier.name}?</Text>
                          <Pressable style={styles.conciergeButton} onPress={handleCallConcierge}>
                            <Phone size={16} color={Colors.foreground} />
                            <Text style={styles.conciergeButtonText}>
                              Contact Concierge to Upgrade
                            </Text>
                          </Pressable>
                        </View>
                      )}
                    </AnimatedView>
                  )}
                </AnimatedView>
              );
            })}
          </View>

          {/* Concierge Contact Card */}
          <View style={styles.section}>
            <View style={styles.conciergeCard}>
              <View style={styles.conciergeHeader}>
                <View style={[styles.iconBox, styles.iconBoxGold]}>
                  <Phone size={20} color={Colors.gold} />
                </View>
                <View style={styles.conciergeInfo}>
                  <Text style={styles.conciergeTitle}>Need Help?</Text>
                  <Text style={styles.conciergeSubtitle}>Membership changes, upgrades & more</Text>
                </View>
              </View>
              <Pressable style={styles.conciergeContactButton} onPress={handleCallConcierge}>
                <Text style={styles.conciergeContactText}>Contact Your Concierge</Text>
              </Pressable>
            </View>
          </View>
        </ScrollView>
      </View>
    </GestureHandlerRootView>
  );
}

const glassCard = {
  backgroundColor: 'rgba(18, 18, 18, 0.8)',
  borderWidth: 1,
  borderColor: 'rgba(51, 51, 51, 0.5)',
  borderRadius: 16,
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    gap: 16,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerText: {
    flex: 1,
  },
  headerTitle: {
    ...Typography.heading.h2,
    fontSize: 24,
  },
  headerSubtitle: {
    fontSize: 14,
    color: Colors.mutedForeground,
  },
  cardContainer: {
    paddingHorizontal: 16,
    marginBottom: 24,
    alignItems: 'center',
  },
  cardWrapper: {
    width: CARD_WIDTH,
    aspectRatio: 1.586,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.4,
    shadowRadius: 30,
    elevation: 20,
  },
  cardFace: {
    position: 'absolute',
    width: '100%',
    height: '100%',
  },
  cardBack: {
    // Back face is positioned absolutely on top
  },
  memberCard: {
    borderRadius: 28,
    padding: 24,
    flex: 1,
    overflow: 'hidden',
  },
  cardShine: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: '50%',
    backgroundColor: 'rgba(255,255,255,0.4)',
    transform: [{ skewX: '-20deg' }],
  },
  flipHint: {
    position: 'absolute',
    bottom: 12,
    right: 16,
    fontSize: 10,
    color: 'rgba(0,0,0,0.4)',
  },
  cardBackContent: {
    flex: 1,
  },
  cardBackCenter: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    marginTop: -26,
  },
  qrBackContainer: {
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },
  qrPlaceholder: {
    width: 120,
    height: 120,
    backgroundColor: 'rgba(0,0,0,0.1)',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  qrPlaceholderText: {
    fontSize: 12,
    color: 'rgba(0,0,0,0.5)',
  },
  scanTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: 'rgba(0,0,0,0.85)',
    marginBottom: 2,
  },
  scanSubtitle: {
    fontSize: 12,
    color: 'rgba(0,0,0,0.6)',
  },
  backInfoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '80%',
    paddingVertical: 6,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.1)',
  },
  backInfoLabel: {
    fontSize: 12,
    color: 'rgba(0,0,0,0.5)',
  },
  backInfoValue: {
    fontSize: 12,
    fontWeight: '600',
    color: 'rgba(0,0,0,0.8)',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  cardEyebrow: {
    fontSize: 11,
    letterSpacing: 3,
    textTransform: 'uppercase',
    color: 'rgba(0,0,0,0.6)',
  },
  cardTitle: {
    fontFamily: 'PlayfairDisplay_700Bold',
    fontSize: 24,
    fontWeight: '700',
    color: 'rgba(0,0,0,0.85)',
  },
  cardBadgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  tierPill: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 9999,
    backgroundColor: 'rgba(0,0,0,0.15)',
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.2)',
  },
  tierPillText: {
    fontSize: 12,
    fontWeight: '600',
    color: 'rgba(0,0,0,0.7)',
  },
  memberNameContainer: {
    marginTop: 20,
  },
  memberNamePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    alignSelf: 'flex-start',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 16,
    backgroundColor: 'rgba(0,0,0,0.12)',
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.2)',
  },
  memberLabel: {
    fontSize: 12,
    color: 'rgba(0,0,0,0.6)',
  },
  memberName: {
    fontSize: 14,
    fontWeight: '600',
    color: 'rgba(0,0,0,0.85)',
  },
  cardFooter: {
    position: 'absolute',
    bottom: 20,
    left: 24,
    right: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  cardFooterLeft: {
    flex: 1,
  },
  passIdLabel: {
    fontSize: 12,
    color: 'rgba(0,0,0,0.6)',
  },
  passIdValue: {
    fontFamily: 'monospace',
    fontSize: 14,
    fontWeight: '600',
    color: 'rgba(0,0,0,0.85)',
    letterSpacing: 1,
  },
  cardHint: {
    fontSize: 11,
    color: 'rgba(0,0,0,0.55)',
    marginTop: 8,
  },
  qrPreview: {
    width: 64,
    height: 64,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.95)',
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 2,
  },
  qrText: {
    fontSize: 7,
    fontWeight: '500',
    color: 'rgba(0,0,0,0.6)',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.9)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  modalContent: {
    backgroundColor: Colors.background,
    borderRadius: 24,
    padding: 24,
    width: '100%',
    maxWidth: 360,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  modalTitle: {
    ...Typography.heading.h3,
  },
  modalCloseButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.muted,
    justifyContent: 'center',
    alignItems: 'center',
  },
  qrContainer: {
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 24,
    marginBottom: 16,
    alignItems: 'center',
  },
  qrValueText: {
    fontFamily: 'monospace',
    fontSize: 14,
    fontWeight: '600',
    color: '#000',
    letterSpacing: 2,
    marginTop: 16,
  },
  modalInstructions: {
    gap: 8,
  },
  instructionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  instructionDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.primary,
  },
  instructionText: {
    fontSize: 14,
    color: Colors.mutedForeground,
  },
  modalCloseBtn: {
    height: 48,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 24,
  },
  modalCloseBtnText: {
    fontSize: 16,
    color: Colors.foreground,
  },
  ctaContainer: {
    paddingHorizontal: 16,
    marginBottom: 28,
  },
  showBarcodeButton: {
    borderRadius: 16,
    overflow: 'hidden',
  },
  showBarcodeGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    height: 56,
  },
  showBarcodeText: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.primaryForeground,
  },
  ctaHint: {
    marginTop: 8,
    fontSize: 12,
    color: Colors.mutedForeground,
    textAlign: 'center',
  },
  section: {
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: 16,
  },
  sectionTitle: {
    ...Typography.heading.h4,
  },
  sectionMeta: {
    fontSize: 12,
    color: Colors.mutedForeground,
  },
  expandableCard: {
    ...glassCard,
    padding: 16,
  },
  expandableHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(51,51,51,0.7)',
    backgroundColor: 'rgba(38,38,38,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconBoxPrimary: {
    backgroundColor: 'rgba(212,175,55,0.1)',
    borderColor: 'rgba(212,175,55,0.2)',
  },
  iconBoxGold: {
    backgroundColor: 'rgba(212,175,55,0.1)',
    borderColor: 'rgba(212,175,55,0.2)',
  },
  expandableInfo: {
    flex: 1,
    marginLeft: 12,
  },
  expandableTitle: {
    ...Typography.heading.h5,
  },
  expandableSubtitle: {
    fontSize: 12,
    color: Colors.mutedForeground,
  },
  amenitiesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 12,
  },
  amenityCard: {
    ...glassCard,
    borderColor: 'rgba(51,51,51,0.6)',
    borderRadius: 12,
    padding: 12,
    width: '48.5%',
  },
  amenityName: {
    fontSize: 14,
    fontWeight: '500',
    color: Colors.foreground,
    marginTop: 8,
  },
  amenityDescription: {
    fontSize: 12,
    color: Colors.mutedForeground,
    marginTop: 2,
  },
  tierCard: {
    ...glassCard,
    borderRadius: 24,
    marginBottom: 16,
    overflow: 'hidden',
  },
  tierCardCurrent: {
    borderColor: 'rgba(212,175,55,0.35)',
  },
  tierHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    gap: 12,
  },
  tierIconBox: {
    width: 44,
    height: 44,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tierInfo: {
    flex: 1,
  },
  tierNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  tierName: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.foreground,
  },
  currentBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 9999,
    backgroundColor: 'rgba(212,175,55,0.15)',
    borderWidth: 1,
    borderColor: 'rgba(212,175,55,0.2)',
  },
  currentBadgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.primary,
  },
  tierPriceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 2,
  },
  tierPrice: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.primary,
  },
  tierBilling: {
    fontSize: 12,
    color: Colors.mutedForeground,
  },
  tierExpanded: {
    paddingHorizontal: 16,
    paddingBottom: 16,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: 'rgba(51,51,51,0.4)',
  },
  tierDescription: {
    fontSize: 14,
    color: Colors.mutedForeground,
    marginBottom: 16,
  },
  guestLimitsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 16,
  },
  guestBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 9999,
  },
  guestBadgeGold: {
    backgroundColor: 'rgba(212,175,55,0.1)',
    borderWidth: 1,
    borderColor: 'rgba(212,175,55,0.25)',
  },
  guestBadgePrimary: {
    backgroundColor: 'rgba(212,175,55,0.1)',
    borderWidth: 1,
    borderColor: 'rgba(212,175,55,0.25)',
  },
  guestBadgeText: {
    fontSize: 12,
    fontWeight: '600',
  },
  perksList: {
    gap: 12,
  },
  perkItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  perkCheck: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: 'rgba(212,175,55,0.15)',
    borderWidth: 1,
    borderColor: 'rgba(212,175,55,0.25)',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 2,
  },
  perkContent: {
    flex: 1,
  },
  perkTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: Colors.foreground,
  },
  perkDescription: {
    fontSize: 12,
    color: Colors.mutedForeground,
  },
  partnerAccess: {
    marginTop: 16,
    padding: 12,
    borderRadius: 12,
    backgroundColor: 'rgba(212,175,55,0.05)',
    borderWidth: 1,
    borderColor: 'rgba(212,175,55,0.2)',
  },
  partnerAccessTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.gold,
    marginBottom: 4,
  },
  partnerAccessText: {
    fontSize: 12,
    color: Colors.mutedForeground,
  },
  upgradeSection: {
    marginTop: 16,
    padding: 16,
    borderRadius: 16,
    backgroundColor: 'rgba(38,38,38,0.2)',
    borderWidth: 1,
    borderColor: 'rgba(51,51,51,0.6)',
  },
  upgradeHint: {
    fontSize: 14,
    color: Colors.mutedForeground,
    textAlign: 'center',
    marginBottom: 12,
  },
  conciergeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    height: 48,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  conciergeButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.foreground,
  },
  conciergeCard: {
    ...glassCard,
    borderColor: 'rgba(51,51,51,0.6)',
    padding: 16,
  },
  conciergeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
  },
  conciergeInfo: {
    flex: 1,
  },
  conciergeTitle: {
    ...Typography.heading.h5,
  },
  conciergeSubtitle: {
    fontSize: 12,
    color: Colors.mutedForeground,
  },
  conciergeContactButton: {
    height: 48,
    borderRadius: 12,
    backgroundColor: Colors.secondary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  conciergeContactText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.foreground,
  },
});
