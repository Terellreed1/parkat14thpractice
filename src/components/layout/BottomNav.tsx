import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { BlurView } from 'expo-blur';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { Home, Calendar, CreditCard, Compass, User } from 'lucide-react-native';
import { Colors, Typography } from '../../../constants/theme';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface NavItem {
  routeName: keyof import('../../types/navigation').MainTabsParamList;
  IconComponent: React.ComponentType<{ size: number; color: string; strokeWidth?: number }>;
  label: string;
}

const navItems: NavItem[] = [
  { routeName: 'Home', IconComponent: Home, label: 'Home' },
  { routeName: 'Events', IconComponent: Calendar, label: 'Events' },
  { routeName: 'Pay', IconComponent: CreditCard, label: 'Pay' },
  { routeName: 'Explore', IconComponent: Compass, label: 'Explore' },
  { routeName: 'Profile', IconComponent: User, label: 'Profile' },
];

export default function BottomNav({
  state,
  descriptors: _descriptors,
  navigation,
}: BottomTabBarProps) {
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      {/* Backdrop blur effect - matching backdrop-blur-2xl */}
      <BlurView intensity={75} tint="dark" style={StyleSheet.absoluteFill} />

      {/* Semi-transparent overlay for bg-card/60 effect */}
      <View style={styles.overlay} />

      {/* Border and background */}
      <View style={[styles.content, { paddingBottom: insets.bottom + 10 }]}>
        <View style={styles.navContainer}>
          {state.routes.map((route, index) => {
            const isFocused = state.index === index;

            const onPress = () => {
              const event = navigation.emit({
                type: 'tabPress',
                target: route.key,
                canPreventDefault: true,
              });

              if (!isFocused && !event.defaultPrevented) {
                navigation.navigate(route.name as any);
              }
            };

            const onLongPress = () => {
              navigation.emit({
                type: 'tabLongPress',
                target: route.key,
              });
            };

            // Find the nav item for this route
            const navItem = navItems.find((item) => item.routeName === route.name);
            if (!navItem) return null;

            return (
              <NavButton
                key={route.key}
                IconComponent={navItem.IconComponent}
                label={navItem.label}
                isActive={isFocused}
                onPress={onPress}
                onLongPress={onLongPress}
              />
            );
          })}
        </View>
      </View>
    </View>
  );
}

interface NavButtonProps {
  IconComponent: React.ComponentType<{ size: number; color: string; strokeWidth?: number }>;
  label: string;
  isActive: boolean;
  onPress: () => void;
  onLongPress: () => void;
}

function NavButton({ IconComponent, label, isActive, onPress, onLongPress }: NavButtonProps) {
  const scale = useSharedValue(isActive ? 1 : 0.98);

  React.useEffect(() => {
    scale.value = withSpring(isActive ? 1 : 0.98, {
      damping: 15,
      stiffness: 300,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isActive]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <AnimatedPressable
      onPress={onPress}
      onLongPress={onLongPress}
      style={[styles.navButton, animatedStyle]}
    >
      {/* Icon */}
      <View style={styles.icon}>
        <IconComponent
          size={22}
          color={isActive ? Colors.primary : Colors.mutedForeground}
          strokeWidth={isActive ? 2.1 : 1.7}
        />
      </View>

      {/* Label */}
      <Text style={[styles.label, isActive && styles.labelActive]}>{label}</Text>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    borderTopWidth: 1,
    borderTopColor: Colors.border + '66',
    overflow: 'hidden',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: Colors.card + '99', // ~60% opacity (bg-card/60)
  },
  content: {
    paddingTop: 4,
    paddingHorizontal: 20,
  },
  navContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  navButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 8,
    position: 'relative',
  },
  icon: {
    marginBottom: 4,
  },
  label: {
    ...Typography.body.sm,
    fontWeight: '600',
    letterSpacing: 0.2,
    color: Colors.mutedForeground,
    marginTop: 2,
  },
  labelActive: {
    color: Colors.primary,
  },
});
