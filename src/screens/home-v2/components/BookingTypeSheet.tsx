import React from 'react';
import { View, Text, StyleSheet, Modal, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { SlideInDown, SlideOutDown } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { Sun, Utensils, Crown } from 'lucide-react-native';
import { Colors, Typography } from '../../../../constants/theme';

type BookingType = 'brunch' | 'dinner' | 'section';

interface BookingTypeSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSelectType: (type: BookingType) => void;
  disabledTypes?: BookingType[];
}

const options: {
  type: BookingType;
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ size?: number; color?: string }>;
}[] = [
  {
    type: 'brunch',
    title: 'Brunch',
    subtitle: 'Weekend brunch with bottomless vibes',
    icon: Sun,
  },
  {
    type: 'dinner',
    title: 'Dinner',
    subtitle: 'Elevated evening dining experience',
    icon: Utensils,
  },
  {
    type: 'section',
    title: 'Section',
    subtitle: 'Bottle service & VIP experience',
    icon: Crown,
  },
];

export const BookingTypeSheet: React.FC<BookingTypeSheetProps> = ({
  open,
  onOpenChange,
  onSelectType,
  disabledTypes = [],
}) => {
  const insets = useSafeAreaInsets();

  if (!open) return null;

  return (
    <Modal
      visible={open}
      transparent
      animationType="fade"
      onRequestClose={() => onOpenChange(false)}
      statusBarTranslucent
    >
      <Pressable style={styles.overlay} onPress={() => onOpenChange(false)}>
        <Pressable onPress={(e) => e.stopPropagation()}>
          <Animated.View
            entering={SlideInDown.duration(300)}
            exiting={SlideOutDown.duration(300)}
            style={[styles.sheet, { paddingBottom: insets.bottom + 16 }]}
          >
            <View style={styles.handle} />

            <View style={styles.header}>
              <Text style={styles.title}>What would you like to book?</Text>
              <Text style={styles.description}>Choose one to continue</Text>
            </View>

            <View style={styles.optionsContainer}>
              {options.map((opt, idx) => {
                const isDisabled = disabledTypes.includes(opt.type);
                return (
                  <Animated.View
                    key={opt.type}
                    entering={SlideInDown.duration(300).delay(idx * 40)}
                  >
                    <Pressable
                      style={({ pressed }) => [
                        styles.option,
                        isDisabled && styles.optionDisabled,
                        pressed && !isDisabled && styles.optionPressed,
                      ]}
                      onPress={() => !isDisabled && onSelectType(opt.type)}
                      disabled={isDisabled}
                    >
                      {/* Left icon bubble */}
                      <View style={[styles.iconBubble, isDisabled && styles.iconBubbleDisabled]}>
                        {React.createElement(opt.icon, {
                          size: 20,
                          color: isDisabled ? Colors.mutedForeground : Colors.primary,
                        })}
                      </View>

                      {/* Text */}
                      <View style={styles.optionContent}>
                        <Text
                          style={[styles.optionTitle, isDisabled && styles.optionTitleDisabled]}
                        >
                          {opt.title}
                        </Text>
                        <Text
                          style={[
                            styles.optionSubtitle,
                            isDisabled && styles.optionSubtitleDisabled,
                          ]}
                          numberOfLines={1}
                        >
                          {opt.subtitle}
                        </Text>
                      </View>

                      {/* Right chevron */}
                      <Ionicons
                        name="chevron-forward"
                        size={20}
                        color={isDisabled ? Colors.mutedForeground : Colors.mutedForeground}
                      />
                    </Pressable>
                  </Animated.View>
                );
              })}
            </View>
          </Animated.View>
        </Pressable>
      </Pressable>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: Colors.background,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingTop: 12,
    paddingHorizontal: 16,
  },
  handle: {
    width: 40,
    height: 4,
    backgroundColor: Colors.border,
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: 20,
  },
  header: {
    marginBottom: 24,
    alignItems: 'center',
  },
  title: {
    ...Typography.heading.h3,
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: Colors.mutedForeground,
  },
  optionsContainer: {
    gap: 12,
    paddingBottom: 24,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.card,
    gap: 12,
  },
  optionPressed: {
    opacity: 0.7,
    transform: [{ scale: 0.99 }],
  },
  optionDisabled: {
    opacity: 0.5,
  },
  iconBubble: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: Colors.muted,
    borderWidth: 1,
    borderColor: Colors.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconBubbleDisabled: {
    backgroundColor: Colors.secondary,
  },
  optionContent: {
    flex: 1,
  },
  optionTitle: {
    marginBottom: 2,
    ...Typography.heading.h5,
  },
  optionTitleDisabled: {
    color: Colors.mutedForeground,
  },
  optionSubtitle: {
    fontSize: 14,
    color: Colors.mutedForeground,
  },
  optionSubtitleDisabled: {
    color: Colors.mutedForeground,
  },
});
