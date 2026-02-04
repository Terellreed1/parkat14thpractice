import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
  withDelay,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { upcomingReservation } from '../../data/mockData';

export const HeroCard: React.FC = () => {
  const opacity = useSharedValue(0);
  const translateY = useSharedValue(20);

  React.useEffect(() => {
    opacity.value = withDelay(300, withTiming(1, { duration: 500 }));
    translateY.value = withDelay(300, withTiming(0, { duration: 500 }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const containerStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }],
  }));

  const handlePress = () => {
    // navigation.navigate('Reservation');
  };

  return (
    <Animated.View style={[styles.container, containerStyle]}>
      {/* Background Image */}
      <Image
        source={{ uri: upcomingReservation.event.image }}
        style={styles.backgroundImage}
        contentFit="cover"
        contentPosition="center 15%"
      />

      {/* Gradient Overlay */}
      <LinearGradient
        colors={['transparent', 'rgba(0,0,0,0.7)', 'rgba(0,0,0,0.95)']}
        locations={[0, 0.3, 1]}
        style={styles.gradient}
      />

      {/* Content */}
      <View style={styles.content}>
        <Text style={styles.dateText}>{upcomingReservation.event.date}</Text>
        <Text style={styles.titleText}>{upcomingReservation.event.title}</Text>
        <Text style={styles.detailsText}>
          {upcomingReservation.table} • {upcomingReservation.time}
        </Text>

        <Pressable
          style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
          onPress={handlePress}
        >
          <Ionicons name="ticket" size={20} color="#000000" />
          <Text style={styles.buttonText}>View Ticket</Text>
        </Pressable>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    borderRadius: 24,
    overflow: 'hidden',
    marginBottom: 24,
  },
  backgroundImage: {
    position: 'absolute',
    width: '100%',
    height: '100%',
  },
  gradient: {
    position: 'absolute',
    width: '100%',
    height: '100%',
  },
  content: {
    padding: 24,
    paddingTop: 128,
  },
  dateText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#D4AF37',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 8,
  },
  titleText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  detailsText: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.7)',
    marginBottom: 16,
  },
  button: {
    width: '100%',
    height: 56,
    backgroundColor: '#D4AF37',
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  buttonPressed: {
    opacity: 0.8,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000000',
  },
});
