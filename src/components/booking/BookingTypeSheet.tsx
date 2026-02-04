import React from 'react';
import { View, Text, StyleSheet, Modal, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { SlideInDown, SlideOutDown } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';

type BookingType = 'brunch' | 'dinner' | 'section';

interface BookingTypeSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSelectType: (type: BookingType) => void;
  disabledTypes?: BookingType[];
}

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
    >
      <Pressable style={styles.overlay} onPress={() => onOpenChange(false)}>
        <Animated.View
          entering={SlideInDown.duration(300)}
          exiting={SlideOutDown.duration(300)}
          style={[styles.sheet, { paddingBottom: insets.bottom + 16 }]}
        >
          <View style={styles.handle} />

          <Text style={styles.title}>What would you like to book?</Text>
          <Text style={styles.description}>Choose one to continue</Text>

          <Pressable
            style={({ pressed }) => [
              styles.option,
              disabledTypes.includes('brunch') && styles.optionDisabled,
              pressed && !disabledTypes.includes('brunch') && styles.optionPressed,
            ]}
            onPress={() => !disabledTypes.includes('brunch') && onSelectType('brunch')}
            disabled={disabledTypes.includes('brunch')}
          >
            <Ionicons
              name="sunny"
              size={24}
              color={disabledTypes.includes('brunch') ? '#999' : '#D4AF37'}
            />
            <View style={styles.optionContent}>
              <Text
                style={[
                  styles.optionTitle,
                  disabledTypes.includes('brunch') && styles.optionTitleDisabled,
                ]}
              >
                Brunch
              </Text>
              <Text
                style={[
                  styles.optionSubtitle,
                  disabledTypes.includes('brunch') && styles.optionSubtitleDisabled,
                ]}
              >
                Weekend brunch with bottomless vibes
              </Text>
            </View>
            <Ionicons
              name="chevron-forward"
              size={20}
              color={disabledTypes.includes('brunch') ? '#999' : '#666'}
            />
          </Pressable>

          <Pressable
            style={({ pressed }) => [
              styles.option,
              disabledTypes.includes('dinner') && styles.optionDisabled,
              pressed && !disabledTypes.includes('dinner') && styles.optionPressed,
            ]}
            onPress={() => !disabledTypes.includes('dinner') && onSelectType('dinner')}
            disabled={disabledTypes.includes('dinner')}
          >
            <Ionicons
              name="restaurant"
              size={24}
              color={disabledTypes.includes('dinner') ? '#999' : '#D4AF37'}
            />
            <View style={styles.optionContent}>
              <Text
                style={[
                  styles.optionTitle,
                  disabledTypes.includes('dinner') && styles.optionTitleDisabled,
                ]}
              >
                Dinner
              </Text>
              <Text
                style={[
                  styles.optionSubtitle,
                  disabledTypes.includes('dinner') && styles.optionSubtitleDisabled,
                ]}
              >
                Elevated evening dining experience
              </Text>
            </View>
            <Ionicons
              name="chevron-forward"
              size={20}
              color={disabledTypes.includes('dinner') ? '#999' : '#666'}
            />
          </Pressable>

          <Pressable
            style={({ pressed }) => [
              styles.option,
              disabledTypes.includes('section') && styles.optionDisabled,
              pressed && !disabledTypes.includes('section') && styles.optionPressed,
            ]}
            onPress={() => !disabledTypes.includes('section') && onSelectType('section')}
            disabled={disabledTypes.includes('section')}
          >
            <Ionicons
              name="people"
              size={24}
              color={disabledTypes.includes('section') ? '#999' : '#D4AF37'}
            />
            <View style={styles.optionContent}>
              <Text
                style={[
                  styles.optionTitle,
                  disabledTypes.includes('section') && styles.optionTitleDisabled,
                ]}
              >
                Section
              </Text>
              <Text
                style={[
                  styles.optionSubtitle,
                  disabledTypes.includes('section') && styles.optionSubtitleDisabled,
                ]}
              >
                Bottle service & VIP experience
              </Text>
            </View>
            <Ionicons
              name="chevron-forward"
              size={20}
              color={disabledTypes.includes('section') ? '#999' : '#666'}
            />
          </Pressable>
        </Animated.View>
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
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingTop: 12,
    paddingHorizontal: 16,
  },
  handle: {
    width: 40,
    height: 4,
    backgroundColor: '#E0E0E0',
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: 24,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    color: '#000000',
    marginBottom: 4,
  },
  description: {
    fontSize: 14,
    color: '#666666',
    marginBottom: 24,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    backgroundColor: '#F5F5F5',
    marginBottom: 12,
    gap: 16,
  },
  optionPressed: {
    opacity: 0.7,
  },
  optionDisabled: {
    opacity: 0.5,
  },
  optionContent: {
    flex: 1,
  },
  optionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000000',
    marginBottom: 4,
  },
  optionTitleDisabled: {
    color: '#999999',
  },
  optionSubtitle: {
    fontSize: 14,
    color: '#666666',
  },
  optionSubtitleDisabled: {
    color: '#999999',
  },
});
