import React from 'react';
import { View, Text, StyleSheet, Pressable, ScrollView } from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeInRight } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { events } from '../../data/mockData';

export const RecommendedEvents: React.FC = () => {
  // Get upcoming events (excluding the first one which is the TONIGHT card)
  const upcomingEvents = events.slice(1, 5);

  const handleEventPress = (_eventId: string) => {
    // navigation.navigate('EventDetail', { eventId });
  };

  const handleSeeAll = () => {
    // navigation.navigate('Events');
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Recommended for you</Text>
        <Pressable onPress={handleSeeAll}>
          <View style={styles.seeAllContainer}>
            <Text style={styles.seeAllText}>Explore</Text>
            <Ionicons name="chevron-forward" size={16} color="#D4AF37" />
          </View>
        </Pressable>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        style={styles.scrollView}
      >
        {upcomingEvents.map((event, index) => (
          <Animated.View key={event.id} entering={FadeInRight.duration(300).delay(index * 100)}>
            <Pressable
              style={({ pressed }) => [styles.eventCard, pressed && styles.eventCardPressed]}
              onPress={() => handleEventPress(event.id)}
            >
              <View style={styles.imageContainer}>
                <Image source={{ uri: event.image }} style={styles.image} contentFit="cover" />
                <LinearGradient
                  colors={['transparent', 'rgba(0,0,0,0.8)']}
                  locations={[0.5, 1]}
                  style={styles.imageGradient}
                />
                <View style={styles.dateOverlay}>
                  <Text style={styles.dateText}>{event.date}</Text>
                </View>
              </View>
              <Text style={styles.eventTitle} numberOfLines={1}>
                {event.title}
              </Text>
              <Text style={styles.eventTime} numberOfLines={1}>
                {event.time}
              </Text>
            </Pressable>
          </Animated.View>
        ))}
      </ScrollView>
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
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000000',
  },
  seeAllContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  seeAllText: {
    fontSize: 14,
    color: '#D4AF37',
    fontWeight: '500',
  },
  scrollView: {
    marginHorizontal: -16,
  },
  scrollContent: {
    paddingHorizontal: 16,
    gap: 16,
  },
  eventCard: {
    width: 160,
  },
  eventCardPressed: {
    opacity: 0.8,
  },
  imageContainer: {
    width: 160,
    height: 192,
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 12,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  imageGradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '50%',
  },
  dateOverlay: {
    position: 'absolute',
    bottom: 12,
    left: 12,
    right: 12,
  },
  dateText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#D4AF37',
  },
  eventTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000000',
    marginBottom: 4,
  },
  eventTime: {
    fontSize: 12,
    color: '#666666',
  },
});
