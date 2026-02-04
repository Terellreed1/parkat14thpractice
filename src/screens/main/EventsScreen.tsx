import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { Users, Music, Shirt } from 'lucide-react-native';
import { events } from '../../data/mockData';
import { useBottomNavHeight } from '../../hooks/use-bottom-nav-height';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '../../../constants/theme';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export default function EventsScreen() {
  const insets = useSafeAreaInsets();
  const bottomNavHeight = useBottomNavHeight();

  const handleEventPress = (eventId: string) => {
    // TODO: Navigate to EventDetail screen when it's implemented
    // For now, we'll just log or handle gracefully
    console.log('Navigate to event:', eventId);
    // navigation.navigate('EventDetail', { eventId });
  };

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          {
            paddingTop: insets.top + 12,
            paddingBottom: bottomNavHeight + Spacing.lg,
          },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <Animated.View entering={FadeIn.duration(300)} style={styles.header}>
          <Text style={styles.title}>Events</Text>
          <Text style={styles.subtitle}>Discover what&apos;s happening</Text>
        </Animated.View>

        {/* Featured Event */}
        <AnimatedPressable
          entering={FadeInDown.duration(400).delay(100)}
          style={styles.featuredEventContainer}
          onPress={() => handleEventPress(events[0].id)}
        >
          <Image
            source={{ uri: events[0].image }}
            style={styles.featuredImage}
            contentFit="cover"
          />
          <LinearGradient
            colors={['transparent', 'rgba(5, 5, 5, 0.6)', Colors.background]}
            locations={[0, 0.4, 1]}
            style={StyleSheet.absoluteFill}
          />
          <View style={styles.featuredContent}>
            <View style={styles.tonightBadge}>
              <Text style={styles.tonightBadgeText}>TONIGHT</Text>
            </View>
            <Text style={styles.featuredTitle}>{events[0].title}</Text>
            <Text style={styles.featuredSubtitle}>{events[0].subtitle}</Text>
            <View style={styles.featuredMeta}>
              <View style={styles.metaItem}>
                <Music size={16} color={Colors.mutedForeground} />
                <Text style={styles.metaText}>{events[0].dj}</Text>
              </View>
              <View style={styles.metaItem}>
                <Users size={16} color={Colors.mutedForeground} />
                <Text style={styles.metaText}>{events[0].attendees}</Text>
              </View>
            </View>
          </View>
        </AnimatedPressable>

        {/* Event List */}
        <View style={styles.eventListContainer}>
          <Text style={styles.sectionTitle}>Coming Up</Text>
          {events.slice(1).map((event, index) => (
            <AnimatedPressable
              key={event.id}
              entering={FadeInDown.duration(400).delay(200 + index * 100)}
              style={styles.eventCard}
              onPress={() => handleEventPress(event.id)}
            >
              <Image
                source={{ uri: event.image }}
                style={styles.eventCardImage}
                contentFit="cover"
              />
              <View style={styles.eventCardContent}>
                <Text style={styles.eventDate}>{event.date}</Text>
                <Text style={styles.eventTitle}>{event.title}</Text>
                <Text style={styles.eventTime}>{event.time}</Text>
                <View style={styles.eventTags}>
                  <View style={styles.tag}>
                    <Music size={12} color={Colors.mutedForeground} />
                    <Text style={styles.tagText}>{event.genre}</Text>
                  </View>
                  <View style={styles.tag}>
                    <Shirt size={12} color={Colors.mutedForeground} />
                    <Text style={styles.tagText}>{event.dressCode}</Text>
                  </View>
                </View>
              </View>
            </AnimatedPressable>
          ))}
        </View>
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
    paddingHorizontal: Spacing.md,
    paddingBottom: Spacing.lg,
    gap: Spacing.lg,
  },
  header: {
    marginBottom: Spacing.sm,
  },
  title: {
    ...Typography.heading.h1,
    color: Colors.foreground,
    marginBottom: Spacing.xs,
  },
  subtitle: {
    ...Typography.body.lg,
    color: Colors.mutedForeground,
  },
  featuredEventContainer: {
    position: 'relative',
    borderRadius: BorderRadius.default,
    overflow: 'hidden',
    height: 256,
    marginBottom: Spacing.md,
  },
  featuredImage: {
    width: '100%',
    height: '100%',
  },
  featuredContent: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: Spacing.lg,
  },
  tonightBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    backgroundColor: Colors.primary,
    borderRadius: BorderRadius.full,
    marginBottom: Spacing.md,
  },
  tonightBadgeText: {
    ...Typography.body.sm,
    color: Colors.primaryForeground,
    fontWeight: '700',
    fontSize: 12,
  },
  featuredTitle: {
    ...Typography.heading.h2,
    color: Colors.foreground,
    marginBottom: Spacing.xs,
  },
  featuredSubtitle: {
    ...Typography.body.md,
    color: Colors.mutedForeground,
    marginBottom: Spacing.md,
  },
  featuredMeta: {
    flexDirection: 'row',
    gap: Spacing.md,
    alignItems: 'center',
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  metaText: {
    ...Typography.body.sm,
    color: Colors.mutedForeground,
  },
  eventListContainer: {
    gap: Spacing.md,
  },
  sectionTitle: {
    ...Typography.heading.h3,
    color: Colors.foreground,
    marginBottom: Spacing.xs,
  },
  eventCard: {
    flexDirection: 'row',
    padding: Spacing.md,
    gap: Spacing.md,
    borderRadius: BorderRadius.default,
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.border,
    ...Shadows.card,
  },
  eventCardImage: {
    width: 96,
    height: 96,
    borderRadius: BorderRadius.lg,
  },
  eventCardContent: {
    flex: 1,
    gap: Spacing.xs,
  },
  eventDate: {
    ...Typography.body.sm,
    color: Colors.primary,
    fontWeight: '600',
    fontSize: 12,
    marginBottom: Spacing.xs / 2,
  },
  eventTitle: {
    ...Typography.heading.h4,
    color: Colors.foreground,
    marginBottom: Spacing.xs / 2,
  },
  eventTime: {
    ...Typography.body.sm,
    color: Colors.mutedForeground,
    fontSize: 12,
    marginBottom: Spacing.xs,
  },
  eventTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.xs,
  },
  tag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm / 2,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    backgroundColor: Colors.secondary,
    borderRadius: BorderRadius.full,
  },
  tagText: {
    ...Typography.body.sm,
    color: Colors.foreground,
    fontSize: 12,
  },
});
