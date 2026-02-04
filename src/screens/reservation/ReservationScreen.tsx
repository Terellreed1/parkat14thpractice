import React, { useMemo } from 'react';
import { View, Text, StyleSheet, Pressable, ScrollView, StatusBar } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { Clock, MapPin, Users, Utensils, Wine, Wallet } from 'lucide-react-native';
import DashedLine from 'react-native-dashed-line';
import { Colors, Typography, BorderRadius, Buttons } from '../../../constants/theme';
import { upcomingReservation } from '../../data/mockData';

export type ReservationParams = {
  reservationType: 'dining' | 'event';
  diningType?: 'brunch' | 'dinner';
  date: string;
  time: string;
  partySize: number;
};

type ReservationRouteProp = RouteProp<{ Reservation: ReservationParams }, 'Reservation'>;

const upperFirst = (s: string) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s);

const makeCode = (prefix: string) =>
  `${prefix}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;

export default function ReservationScreen() {
  const navigation = useNavigation<any>();
  const route = useRoute<ReservationRouteProp>();
  const insets = useSafeAreaInsets();

  const params = route.params;
  const isDiningReservation = params?.reservationType === 'dining';

  const confirmationCode = useMemo(() => {
    if (isDiningReservation && params?.diningType) {
      const prefix = params.diningType.toUpperCase().slice(0, 3);
      return makeCode(prefix);
    }
    return upcomingReservation.confirmationCode || makeCode('PRK');
  }, [isDiningReservation, params?.diningType]);

  // Use local image for brunch, fallback to mock data for events
  const heroImage = isDiningReservation
    ? require('../../../assets/images/hero-background.png')
    : { uri: upcomingReservation.event.image };

  const heroTitle =
    isDiningReservation && params
      ? `${params.diningType === 'brunch' ? 'Sunday Brunch' : 'Dinner'} at The Park`
      : upcomingReservation.event.title;

  const heroDate = isDiningReservation && params ? params.date : upcomingReservation.event.date;
  const timeLabel = isDiningReservation && params ? params.time : upcomingReservation.time;
  const guestsLabel = isDiningReservation && params ? params.partySize : upcomingReservation.guests;
  const locationLabel = isDiningReservation ? 'Main Floor' : upcomingReservation.floor;

  const typeLabel =
    isDiningReservation && params
      ? upperFirst(params.diningType || '')
      : upcomingReservation.table?.split(' - ')[1] || upcomingReservation.table;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingTop: insets.top + 18, paddingBottom: insets.bottom + 18 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Pressable
            style={({ pressed }) => [styles.backButton, pressed && styles.buttonPressed]}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="chevron-back" size={20} color={Colors.foreground} />
          </Pressable>

          <View style={styles.headerContent}>
            <Text style={styles.headerTitle}>
              {isDiningReservation ? 'Your Reservation' : 'Your Ticket'}
            </Text>
            <Text style={styles.headerSubtitle} numberOfLines={1}>
              {heroTitle}
            </Text>
          </View>
        </View>

        {/* Ticket Card */}
        <Animated.View entering={FadeInDown.duration(350).delay(100)} style={styles.ticketCard}>
          {/* Image Header */}
          <View style={styles.imageContainer}>
            <Image source={heroImage} style={styles.heroImage} contentFit="cover" />

            <LinearGradient
              colors={['rgba(0,0,0,0.45)', 'transparent', 'transparent']}
              locations={[0, 0.4, 1]}
              style={styles.topGradient}
            />
            <LinearGradient
              colors={['transparent', 'rgba(0,0,0,0.2)', 'rgba(0,0,0,0.85)']}
              locations={[0, 0.5, 1]}
              style={styles.bottomGradient}
            />

            {/* Type badge */}
            <BlurView intensity={20} tint="dark" style={styles.typeBadge}>
              {isDiningReservation ? (
                <Utensils size={14} color="rgba(255,255,255,0.85)" />
              ) : (
                <Wine size={14} color="rgba(255,255,255,0.85)" />
              )}
              <Text style={styles.typeBadgeText}>{isDiningReservation ? 'Dining' : 'Ticket'}</Text>
            </BlurView>

            {/* Title block */}
            <View style={styles.titleBlock}>
              <Text style={styles.dateLabel}>{heroDate}</Text>
              <Text style={styles.heroTitle} numberOfLines={2}>
                {heroTitle}
              </Text>
            </View>
          </View>

          {/* Details */}
          <View style={styles.detailsContainer}>
            <View style={styles.detailsGrid}>
              <View style={styles.detailItem}>
                <Clock size={20} color={Colors.primary} />
                <View>
                  <Text style={styles.detailLabel}>Time</Text>
                  <Text style={styles.detailValue}>{timeLabel}</Text>
                </View>
              </View>

              <View style={styles.detailItem}>
                <Users size={20} color={Colors.primary} />
                <View>
                  <Text style={styles.detailLabel}>Guests</Text>
                  <Text style={styles.detailValue}>{guestsLabel} people</Text>
                </View>
              </View>

              <View style={styles.detailItem}>
                <MapPin size={20} color={Colors.primary} />
                <View>
                  <Text style={styles.detailLabel}>Location</Text>
                  <Text style={styles.detailValue}>{locationLabel}</Text>
                </View>
              </View>

              <View style={styles.detailItem}>
                {isDiningReservation ? (
                  <Utensils size={20} color={Colors.primary} />
                ) : (
                  <Wine size={20} color={Colors.primary} />
                )}
                <View style={styles.detailItemContent}>
                  <Text style={styles.detailLabel}>{isDiningReservation ? 'Type' : 'Table'}</Text>
                  <Text style={styles.detailValue} numberOfLines={1}>
                    {typeLabel}
                  </Text>
                </View>
              </View>
            </View>

            {/* Confirmation Code */}
            <View style={styles.confirmationSection}>
              <DashedLine
                dashLength={3}
                dashThickness={1}
                dashGap={3}
                dashColor="rgba(255, 255, 255, 0.2)"
                style={styles.dashedLine}
              />
              <Text style={styles.confirmationLabel}>Confirmation code</Text>
              <Text style={styles.confirmationCode}>{confirmationCode}</Text>
            </View>

            {/* NFC Tap Instruction */}
            <Text style={styles.instruction}>
              {isDiningReservation
                ? 'Tap your phone at the host stand upon arrival.'
                : 'Tap your phone at the door for express entry.'}
            </Text>
          </View>
        </Animated.View>

        {/* Actions */}
        <Animated.View entering={FadeIn.duration(300).delay(300)} style={styles.actionsContainer}>
          <Pressable
            style={({ pressed }) => [styles.primaryButton, pressed && styles.buttonPressed]}
            onPress={() => {
              // Apple Wallet integration placeholder
            }}
          >
            <Wallet size={20} color={Colors.primaryForeground} />
            <Text style={styles.primaryButtonText}>Add to Apple Wallet</Text>
          </Pressable>

          <Pressable
            style={({ pressed }) => [styles.secondaryButton, pressed && styles.buttonPressed]}
            onPress={() => {
              // Navigate to menu or bottles
            }}
          >
            {isDiningReservation ? (
              <>
                <Utensils size={20} color={Colors.foreground} />
                <Text style={styles.secondaryButtonText}>
                  View {params?.diningType === 'brunch' ? 'Brunch' : 'Dinner'} Menu
                </Text>
              </>
            ) : (
              <>
                <Wine size={20} color={Colors.foreground} />
                <Text style={styles.secondaryButtonText}>Pre-order Bottles</Text>
              </>
            )}
          </Pressable>
        </Animated.View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginBottom: 24,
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
  buttonPressed: {
    opacity: 0.8,
    transform: [{ scale: 0.98 }],
  },
  headerContent: {
    flex: 1,
  },
  headerTitle: {
    ...Typography.heading.h2,
    lineHeight: 28,
  },
  headerSubtitle: {
    fontSize: 14,
    color: Colors.mutedForeground,
    marginTop: 2,
  },
  ticketCard: {
    borderRadius: BorderRadius['2xl'],
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    backgroundColor: Colors.card,
    overflow: 'hidden',
    marginBottom: 24,
  },
  imageContainer: {
    height: 176,
    position: 'relative',
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  topGradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '50%',
  },
  bottomGradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '100%',
  },
  typeBadge: {
    position: 'absolute',
    top: 16,
    left: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    overflow: 'hidden',
  },
  typeBadgeText: {
    fontSize: 11,
    letterSpacing: 2,
    textTransform: 'uppercase',
    color: 'rgba(255, 255, 255, 0.85)',
  },
  titleBlock: {
    position: 'absolute',
    bottom: 16,
    left: 16,
    right: 16,
  },
  dateLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.primary,
    marginBottom: 4,
  },
  heroTitle: {
    ...Typography.heading.h3,
    color: '#FFFFFF',
    lineHeight: 24,
  },
  detailsContainer: {
    padding: 20,
    gap: 20,
  },
  detailsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  detailItem: {
    width: '45%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  detailItemContent: {
    flex: 1,
  },
  detailLabel: {
    fontSize: 12,
    color: Colors.mutedForeground,
  },
  detailValue: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.foreground,
  },
  confirmationSection: {
    paddingTop: 20,
    alignItems: 'center',
  },
  dashedLine: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
  },
  confirmationLabel: {
    fontSize: 12,
    color: Colors.mutedForeground,
    marginBottom: 8,
  },
  confirmationCode: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.primary,
    letterSpacing: 3,
    fontFamily: 'SpaceMono_700Bold',
  },
  instruction: {
    fontSize: 12,
    color: Colors.mutedForeground,
    textAlign: 'center',
  },
  actionsContainer: {
    gap: 12,
  },
  primaryButton: {
    ...Buttons.primary,
    height: 56,
    borderRadius: BorderRadius.lg,
    flexDirection: 'row',
    gap: 8,
  },
  primaryButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.primaryForeground,
  },
  secondaryButton: {
    height: 56,
    borderRadius: BorderRadius.lg,
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.border,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  secondaryButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.foreground,
  },
});
