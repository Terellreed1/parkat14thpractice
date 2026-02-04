import React from 'react';
import { View, Text, StyleSheet, Modal, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { SlideInDown, SlideOutDown } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';

interface DiningBookingFlowProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  type: 'brunch' | 'dinner';
  onBack: () => void;
}

export const DiningBookingFlow: React.FC<DiningBookingFlowProps> = ({
  open,
  onOpenChange: _onOpenChange,
  type,
  onBack,
}) => {
  const insets = useSafeAreaInsets();

  if (!open) return null;

  return (
    <Modal visible={open} transparent animationType="fade" onRequestClose={onBack}>
      <Pressable style={styles.overlay} onPress={onBack}>
        <Animated.View
          entering={SlideInDown.duration(300)}
          exiting={SlideOutDown.duration(300)}
          style={[styles.sheet, { paddingBottom: insets.bottom + 16 }]}
        >
          <View style={styles.header}>
            <Pressable onPress={onBack}>
              <Ionicons name="arrow-back" size={24} color="#000000" />
            </Pressable>
            <Text style={styles.title}>{type === 'brunch' ? 'Brunch' : 'Dinner'} Booking</Text>
            <View style={{ width: 24 }} />
          </View>

          <View style={styles.content}>
            <Text style={styles.placeholderText}>
              Dining booking flow for {type} will be implemented here
            </Text>
            <Text style={styles.placeholderSubtext}>
              This would include date selection, party size, and table preferences
            </Text>
          </View>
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
    maxHeight: '80%',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    color: '#000000',
  },
  content: {
    paddingVertical: 24,
  },
  placeholderText: {
    fontSize: 16,
    color: '#000000',
    textAlign: 'center',
    marginBottom: 8,
  },
  placeholderSubtext: {
    fontSize: 14,
    color: '#666666',
    textAlign: 'center',
  },
});
