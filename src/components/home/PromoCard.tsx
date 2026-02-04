import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Image } from 'expo-image';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { events } from '../../data/mockData';

export const PromoCard: React.FC = () => {
  const [isDismissed, setIsDismissed] = useState(false);

  // Find the NYE event or featured event
  const featuredEvent = events.find((e) => e.id === '5') || events.find((e) => e.isFeatured);

  if (!featuredEvent || isDismissed) return null;

  const handlePress = () => {
    // Navigate to event detail - adjust route name based on your navigation structure
    // navigation.navigate('EventDetail', { eventId: featuredEvent.id });
  };

  return (
    <Animated.View
      entering={FadeIn.duration(300).delay(200)}
      exiting={FadeOut.duration(300)}
      style={styles.container}
    >
      <Pressable style={styles.dismissButton} onPress={() => setIsDismissed(true)}>
        <Ionicons name="close" size={14} color="#666" />
      </Pressable>

      <Pressable style={styles.content} onPress={handlePress}>
        <View style={styles.imageContainer}>
          <Image source={{ uri: featuredEvent.image }} style={styles.image} contentFit="cover" />
        </View>

        <View style={styles.textContainer}>
          <Text style={styles.dateText}>{featuredEvent.date}</Text>
          <Text style={styles.titleText} numberOfLines={1}>
            {featuredEvent.title}
          </Text>
          <Text style={styles.subtitleText} numberOfLines={1}>
            {featuredEvent.subtitle}
          </Text>
        </View>

        <Ionicons name="chevron-forward" size={20} color="#D4AF37" />
      </Pressable>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    overflow: 'hidden',
    borderRadius: 16,
    backgroundColor: 'rgba(212, 175, 55, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.3)',
  },
  dismissButton: {
    position: 'absolute',
    top: 12,
    right: 12,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    gap: 16,
  },
  imageContainer: {
    width: 64,
    height: 64,
    borderRadius: 12,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  textContainer: {
    flex: 1,
    minWidth: 0,
  },
  dateText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#D4AF37',
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    marginBottom: 4,
  },
  titleText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000000',
    marginBottom: 4,
  },
  subtitleText: {
    fontSize: 14,
    color: '#666666',
  },
});
