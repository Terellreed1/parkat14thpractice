import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, StatusBar } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
  FadeIn,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { useBottomNavHeight } from '../../hooks/use-bottom-nav-height';
import { SohoHero } from '../../components/home/SohoHero';
import { RecommendedEvents } from '../../components/home/RecommendedEvents';
import { HeroCard } from '../../components/home/HeroCard';
import { BookingTypeSheet } from '../../components/booking/BookingTypeSheet';
import { DiningBookingFlow } from '../../components/booking/DiningBookingFlow';
import { ComingTonightSheet } from '../../components/booking/ComingTonightSheet';
import { currentUser, upcomingReservation } from '../../data/mockData';

type BookingType = 'brunch' | 'dinner' | 'section';
type DiningType = 'brunch' | 'dinner';

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const bottomNavHeight = useBottomNavHeight();
  const [showBookingSheet, setShowBookingSheet] = useState(false);
  const [showDiningFlow, setShowDiningFlow] = useState(false);
  const [diningType, setDiningType] = useState<DiningType>('brunch');
  const [showComingTonightSheet, setShowComingTonightSheet] = useState(false);
  const [isComingTonight, setIsComingTonight] = useState(false);

  const headerOpacity = useSharedValue(0);
  const headerTranslateY = useSharedValue(-10);

  React.useEffect(() => {
    headerOpacity.value = withTiming(1, { duration: 500 });
    headerTranslateY.value = withTiming(0, { duration: 500 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const headerStyle = useAnimatedStyle(() => ({
    opacity: headerOpacity.value,
    transform: [{ translateY: headerTranslateY.value }],
  }));

  // Dinner time rule: disable brunch outside brunch hours
  // Adjust these hours to match your real operations
  const disabledTypes = useMemo(() => {
    const hour = new Date().getHours();
    const isDinnerTime = hour >= 16 || hour < 11; // brunch only 11am–3:59pm
    return isDinnerTime ? (['brunch'] as BookingType[]) : [];
  }, []);

  const handleBookTable = () => {
    setShowBookingSheet(true);
  };

  const handleSelectBookingType = (type: BookingType) => {
    // Safety: block selection if disabled (sheet also blocks)
    if (disabledTypes.includes(type)) return;

    setShowBookingSheet(false);

    if (type === 'section') {
      // Navigate to existing table booking flow
      // navigation.navigate('Book');
      return;
    }

    setDiningType(type);
    setShowDiningFlow(true);
  };

  const handleDiningFlowBack = () => {
    setShowDiningFlow(false);
    setShowBookingSheet(true);
  };

  const handleComingTonight = () => {
    setShowComingTonightSheet(true);
  };

  const handleConfirmTonight = (_partySize: number) => {
    setIsComingTonight(true);
    setShowComingTonightSheet(false);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* Header with notification and avatar */}
      <Animated.View
        style={[
          styles.header,
          {
            paddingTop: insets.top + 12,
          },
          headerStyle,
        ]}
      >
        <Pressable
          style={({ pressed }) => [styles.notificationButton, pressed && styles.buttonPressed]}
          onPress={() => {
            // navigation.navigate('Notifications');
          }}
        >
          <Ionicons name="notifications-outline" size={20} color="#000000" />
          <View style={styles.badge}>
            <Text style={styles.badgeText}>2</Text>
          </View>
        </Pressable>

        <Pressable
          onPress={() => {
            // navigation.navigate('Profile');
          }}
        >
          <Image source={{ uri: currentUser.avatar }} style={styles.avatar} contentFit="cover" />
        </Pressable>
      </Animated.View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: bottomNavHeight + 24 }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Soho-style Hero */}
        <SohoHero
          onBookTable={handleBookTable}
          onComingTonight={handleComingTonight}
          isComingTonight={isComingTonight}
        />

        {/* Content */}
        <View style={styles.content}>
          {/* ✅ PromoCard removed */}

          {/* Tonight's Reservation (if exists) */}
          {upcomingReservation && (
            <Animated.View entering={FadeIn.duration(300).delay(300)}>
              <HeroCard />
            </Animated.View>
          )}

          {/* Recommended Events */}
          <RecommendedEvents />
        </View>
      </ScrollView>

      {/* Booking Type Selection Sheet */}
      <BookingTypeSheet
        open={showBookingSheet}
        onOpenChange={setShowBookingSheet}
        onSelectType={handleSelectBookingType}
        disabledTypes={disabledTypes}
      />

      {/* Dining Booking Flow */}
      <DiningBookingFlow
        open={showDiningFlow}
        onOpenChange={setShowDiningFlow}
        type={diningType}
        onBack={handleDiningFlowBack}
      />

      {/* Coming Tonight Sheet */}
      <ComingTonightSheet
        open={showComingTonightSheet}
        onOpenChange={setShowComingTonightSheet}
        onConfirm={handleConfirmTonight}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 20,
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingHorizontal: 16,
    gap: 12,
  },
  notificationButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderWidth: 1,
    borderColor: 'rgba(0, 0, 0, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  buttonPressed: {
    opacity: 0.7,
  },
  badge: {
    position: 'absolute',
    top: -4,
    right: -4,
    width: 20,
    height: 20,
    backgroundColor: '#D4AF37',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#000000',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: 'rgba(212, 175, 55, 0.5)',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 24,
  },
  content: {
    paddingHorizontal: 16,
    paddingTop: 24,
    gap: 24,
  },
});
