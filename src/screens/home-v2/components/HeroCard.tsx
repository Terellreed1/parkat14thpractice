import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeIn } from 'react-native-reanimated';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { upcomingReservation } from '../../../data/mockData';
import { Buttons, Typography } from '@/constants/theme';

export const HeroCard: React.FC = () => {
  const navigation = useNavigation<any>();
  const hasReservation = Boolean(upcomingReservation?.event);

  return (
    <View style={styles.container}>
      {/* Section label */}
      <View style={styles.sectionLabel}>
        <View style={styles.labelDot} />
        <Text style={styles.labelText}>Tonight&apos;s Event</Text>
      </View>

      {/* Card */}
      {!hasReservation ? (
        <Animated.View entering={FadeIn.duration(280)} style={styles.card}>
          <View style={styles.glow} />

          <View style={styles.cardContent}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardHeaderText}>Your next night out</Text>
              <View style={styles.badge}>
                <Text style={styles.badgeText}>No reservation</Text>
              </View>
            </View>

            <Text style={styles.cardTitle}>Book a table to unlock your pass</Text>
            <Text style={styles.cardSubtitle}>Reserve early for priority seating and entry.</Text>

            <Pressable
              style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
              onPress={() => {
                // navigation.navigate('Book');
              }}
            >
              <Ionicons name="calendar-outline" size={16} color="#050505" />
              <Text style={styles.buttonText}>Book a table</Text>
            </Pressable>
          </View>
        </Animated.View>
      ) : (
        <Animated.View entering={FadeIn.duration(280)} style={styles.reservationCard}>
          {/* Background Image */}
          <Image
            source={{ uri: upcomingReservation.event.image }}
            style={styles.reservationImage}
            contentFit="cover"
          />

          {/* Premium overlays */}
          <View style={styles.reservationOverlay1} />
          <LinearGradient
            colors={['transparent', 'rgba(5,5,5,0.35)', 'rgba(5,5,5,0.90)']}
            locations={[0, 0.65, 1]}
            style={styles.reservationOverlay2}
          />

          {/* Content */}
          <View style={styles.reservationContent}>
            <View style={styles.reservationDateChip}>
              <Text style={styles.reservationDateText}>{upcomingReservation.event.date}</Text>
            </View>

            <Text style={styles.reservationTitle}>{upcomingReservation.event.title}</Text>

            <Text style={styles.reservationSubtitle}>
              {upcomingReservation.table} • {upcomingReservation.time}
            </Text>

            <Pressable
              style={({ pressed }) => [styles.reservationButton, pressed && styles.buttonPressed]}
              onPress={() => {
                navigation.navigate('Reservation', {
                  reservationType: 'event',
                  date: upcomingReservation.event.date,
                  time: upcomingReservation.time,
                  partySize: upcomingReservation.guests,
                });
              }}
            >
              <Ionicons name="ticket-outline" size={16} color="#050505" />
              <Text style={styles.reservationButtonText}>View Pass</Text>
            </Pressable>
          </View>
        </Animated.View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 24,
  },
  sectionLabel: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 16,
    marginTop: 8,
    marginBottom: 12,
  },
  labelDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#D4AF37',
  },
  labelText: {
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
    color: 'rgba(255, 255, 255, 0.7)',
  },
  card: {
    marginHorizontal: 16,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    backgroundColor: 'rgba(28, 28, 28, 0.8)',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 18 },
    shadowOpacity: 0.35,
    shadowRadius: 50,
    elevation: 18,
  },
  glow: {
    position: 'absolute',
    top: -96,
    right: -96,
    width: 224,
    height: 224,
    borderRadius: 112,
    backgroundColor: 'rgba(212, 175, 55, 0.2)',
    opacity: 0.3,
  },
  cardContent: {
    padding: 20,
    position: 'relative',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  cardHeaderText: {
    fontSize: 11,
    color: 'rgba(255, 255, 255, 0.6)',
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
  },
  badgeText: {
    fontSize: 10,
    color: 'rgba(255, 255, 255, 0.7)',
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
    marginTop: 8,
    marginBottom: 4,
  },
  cardSubtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.6)',
    marginTop: 4,
  },
  button: {
    marginTop: 16,
    height: 44,
    backgroundColor: '#D4AF37',
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  buttonPressed: {
    opacity: 0.8,
    transform: [{ scale: 0.99 }],
  },
  buttonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#050505',
  },
  reservationCard: {
    marginHorizontal: 16,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    overflow: 'hidden',
    minHeight: 250,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 18 },
    shadowOpacity: 0.35,
    shadowRadius: 50,
    elevation: 18,
  },
  reservationImage: {
    position: 'absolute',
    width: '100%',
    height: '100%',
  },
  reservationOverlay1: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.35)',
  },
  reservationOverlay2: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  reservationContent: {
    position: 'relative',
    minHeight: 250,
    padding: 20,
    justifyContent: 'flex-end',
  },
  reservationDateChip: {
    alignSelf: 'flex-start',
    marginBottom: 8,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
  },
  reservationDateText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#D4AF37',
    letterSpacing: 0.5,
  },
  reservationTitle: {
    ...Typography.heading.h2,
    marginBottom: 4,
  },
  reservationSubtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.7)',
    marginTop: 4,
  },
  reservationButton: {
    ...Buttons.primary,
    marginTop: 16,
    flexDirection: 'row',
    gap: 8,
    height: 44,
    backgroundColor: 'rgba(212, 175, 55, 0.7)', // Colors.primary with opacity
  },
  reservationButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000', // Keep text fully opaque
  },
});
