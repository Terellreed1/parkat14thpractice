import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import Animated, { FadeInRight } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { events } from '../../../data/mockData';
import { BorderRadius, Typography } from '@/constants/theme';

export const RecommendedEvents: React.FC = () => {
  const navigation = useNavigation<any>();

  // Excluding the first one (TONIGHT card shown elsewhere)
  const upcomingEvents = events.slice(1, 5).map((e) => ({
    ...e,
    type: 'free' as const,
    price: 0,
  }));

  const handleEventPress = (_eventId: string) => {
    // navigation.navigate('EventDetail', { eventId });
  };

  const handleSeeAll = () => {
    navigation.navigate('Events');
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Recommended for you</Text>
          <Text style={styles.subtitle}>Curated picks for your vibe this week</Text>
        </View>

        <Pressable onPress={handleSeeAll}>
          <View style={styles.exploreButton}>
            <Text style={styles.exploreText}>Explore</Text>
            <Ionicons name="chevron-forward" size={16} color="#D4AF37" />
          </View>
        </Pressable>
      </View>

      {/* Horizontal carousel */}
      <View style={styles.carouselContainer}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.carouselContent}
        >
          {upcomingEvents.map((event, index) => (
            <Animated.View
              key={event.id}
              entering={FadeInRight.duration(280).delay(80 + index * 50)}
            >
              <Pressable
                style={({ pressed }) => [styles.eventCard, pressed && styles.eventCardPressed]}
                onPress={() => handleEventPress(event.id)}
              >
                <View style={styles.imageContainer}>
                  <Image source={{ uri: event.image }} style={styles.image} contentFit="cover" />

                  {/* Premium overlays */}
                  <LinearGradient
                    colors={['transparent', 'rgba(5,5,5,0.35)', 'rgba(5,5,5,0.90)']}
                    locations={[0, 0.5, 1]}
                    style={styles.imageOverlay1}
                  />
                  <View style={styles.imageOverlay2} />

                  {/* Date chip */}
                  <BlurView intensity={20} tint="dark" style={styles.dateChip}>
                    <Text style={styles.dateText}>{event.date}</Text>
                  </BlurView>

                  {/* Bottom title strip */}
                  <View style={styles.titleStrip}>
                    <Text style={styles.eventTitle} numberOfLines={1}>
                      {event.title}
                    </Text>
                    <Text style={styles.eventTime} numberOfLines={1}>
                      {event.time}
                    </Text>
                  </View>
                </View>
              </Pressable>
            </Animated.View>
          ))}
        </ScrollView>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 24,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: 16,
  },
  title: {
    ...Typography.heading.h3,
  },
  subtitle: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.6)',
    marginTop: 4,
  },
  exploreButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    height: 32,
    paddingHorizontal: 8,
  },
  exploreText: {
    fontSize: 14,
    color: '#D4AF37',
    fontWeight: '500',
  },
  carouselContainer: {
    marginHorizontal: -16,
    paddingHorizontal: 16,
  },
  carouselContent: {
    gap: 16,
    paddingBottom: 12,
  },
  eventCard: {
    width: 168,
  },
  eventCardPressed: {
    opacity: 0.8,
    transform: [{ scale: 0.99 }],
  },
  imageContainer: {
    width: 168,
    height: 208,
    borderRadius: 24,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 14 },
    shadowOpacity: 0.35,
    shadowRadius: 40,
    elevation: 14,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  imageOverlay1: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  imageOverlay2: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.25)',
  },
  dateChip: {
    position: 'absolute',
    top: 12,
    left: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    backgroundColor: 'rgba(0, 0, 0, 0.35)',
    overflow: 'hidden',
  },
  dateText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#D4AF37',
  },
  titleStrip: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 12,
  },
  eventTitle: {
    ...Typography.heading.h5,
    marginBottom: 2,
    fontSize: 14,
  },
  eventTime: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.6)',
  },
});
