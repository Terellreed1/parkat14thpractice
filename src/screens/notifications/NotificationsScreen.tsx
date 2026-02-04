import React, { useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, StatusBar } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { FadeInDown, useReducedMotion } from 'react-native-reanimated';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, BorderRadius, Typography } from '../../../constants/theme';
import { notifications } from '../../data/mockData';

export default function NotificationsScreen() {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const reduceMotion = useReducedMotion();

  const hasUnread = useMemo(() => notifications.some((n) => !n.read), []);
  const unreadCount = useMemo(
    () => notifications.reduce((acc, n) => acc + (n.read ? 0 : 1), 0),
    []
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
        <View style={styles.headerContent}>
          <Pressable
            onPress={() => navigation.goBack()}
            style={({ pressed }) => [styles.backButton, pressed && styles.buttonPressed]}
            accessibilityLabel="Back"
          >
            <Ionicons name="chevron-back" size={20} color={Colors.foreground} />
          </Pressable>

          <View style={styles.headerTextContainer}>
            <Text style={styles.headerTitle}>Notifications</Text>
            <Text style={styles.headerSubtitle}>
              {hasUnread ? 'New updates waiting' : "You're all caught up"}
            </Text>
          </View>

          {hasUnread && (
            <View style={styles.unreadBadge}>
              <View style={styles.unreadDot} />
              <Text style={styles.unreadText}>{unreadCount} New</Text>
            </View>
          )}
        </View>
        <View style={styles.headerDivider} />
      </View>

      {/* List */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: insets.bottom + 18 }]}
        showsVerticalScrollIndicator={false}
      >
        {notifications.map((notification, index) => {
          const unread = !notification.read;

          return (
            <Animated.View
              key={notification.id}
              entering={
                reduceMotion
                  ? undefined
                  : FadeInDown.duration(320)
                      .delay(index * 40)
                      .springify()
              }
            >
              <Pressable
                style={({ pressed }) => [
                  styles.notificationCard,
                  unread && styles.notificationCardUnread,
                  pressed && styles.cardPressed,
                ]}
                onPress={() => {
                  // Later: navigation.navigate(notification.path) or open detail
                }}
              >
                {/* Unread dot (top-right) */}
                {unread && <View style={styles.unreadIndicator} />}

                <View style={styles.cardContent}>
                  {/* Left accent bar */}
                  <View
                    style={[
                      styles.accentBar,
                      unread ? styles.accentBarUnread : styles.accentBarRead,
                    ]}
                  />

                  <View style={styles.textContainer}>
                    <View style={styles.titleRow}>
                      <View style={styles.titleContainer}>
                        <Text style={styles.notificationTitle} numberOfLines={1}>
                          {notification.title}
                        </Text>
                        {unread && (
                          <View style={styles.newPill}>
                            <Text style={styles.newPillText}>NEW</Text>
                          </View>
                        )}
                      </View>
                      <Text style={styles.timeText}>{notification.time}</Text>
                    </View>

                    <Text style={styles.messageText}>{notification.message}</Text>
                  </View>
                </View>
              </Pressable>
            </Animated.View>
          );
        })}

        {notifications.length === 0 && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>No notifications yet.</Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    backgroundColor: 'rgba(5, 5, 5, 0.7)',
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingBottom: 12,
    gap: 16,
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(18, 18, 18, 0.7)',
    borderWidth: 1,
    borderColor: Colors.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonPressed: {
    transform: [{ scale: 0.98 }],
  },
  headerTextContainer: {
    flex: 1,
  },
  headerTitle: {
    ...Typography.display.md,
    color: Colors.foreground,
  },
  headerSubtitle: {
    ...Typography.body.md,
    color: Colors.mutedForeground,
  },
  unreadBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.25)',
    backgroundColor: 'rgba(212, 175, 55, 0.1)',
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.gold,
  },
  unreadText: {
    ...Typography.body.sm,
    fontWeight: '600',
    color: Colors.gold,
  },
  headerDivider: {
    height: 1,
    backgroundColor: 'rgba(51, 51, 51, 0.6)',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
    gap: 12,
  },
  notificationCard: {
    position: 'relative',
    borderRadius: BorderRadius['2xl'],
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(51, 51, 51, 0.6)',
    backgroundColor: 'rgba(18, 18, 18, 0.4)',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.22,
    shadowRadius: 30,
    elevation: 8,
  },
  notificationCardUnread: {
    borderColor: 'rgba(212, 175, 55, 0.3)',
  },
  cardPressed: {
    transform: [{ scale: 0.995 }],
  },
  unreadIndicator: {
    position: 'absolute',
    top: 16,
    right: 16,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: Colors.primary,
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 16,
  },
  accentBar: {
    marginTop: 4,
    width: 6,
    height: 40,
    borderRadius: 3,
  },
  accentBarUnread: {
    backgroundColor: 'rgba(212, 175, 55, 0.7)',
  },
  accentBarRead: {
    backgroundColor: 'rgba(51, 51, 51, 0.6)',
  },
  textContainer: {
    flex: 1,
    paddingRight: 24,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 12,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
  },
  notificationTitle: {
    ...Typography.heading.h5,
    fontWeight: '600',
    color: Colors.foreground,
    fontSize: 16,
    flexShrink: 1,
  },
  newPill: {
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.2)',
    backgroundColor: 'rgba(212, 175, 55, 0.1)',
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  newPillText: {
    fontSize: 10,
    fontWeight: '600',
    color: Colors.primary,
  },
  timeText: {
    fontSize: 11,
    color: Colors.mutedForeground,
    flexShrink: 0,
  },
  messageText: {
    ...Typography.body.sm,
    color: Colors.mutedForeground,
    marginTop: 4,
    lineHeight: 20,
  },
  emptyState: {
    borderRadius: BorderRadius['2xl'],
    borderWidth: 1,
    borderColor: 'rgba(51, 51, 51, 0.6)',
    backgroundColor: 'rgba(18, 18, 18, 0.4)',
    padding: 32,
    alignItems: 'center',
  },
  emptyText: {
    ...Typography.body.sm,
    color: Colors.mutedForeground,
  },
});
