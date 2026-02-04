import React, { useEffect, useMemo, useRef, useState } from 'react';
import { View, Text, StyleSheet, Modal, Pressable, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { SlideInDown, SlideOutDown, FadeIn } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { BorderRadius, Buttons, Colors, Typography } from '../../../../constants/theme';

interface DiningBookingFlowProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  type: 'brunch' | 'dinner';
  onBack: () => void;
}

const availableDates = [
  { date: 'Today', day: 'Fri', num: '6' },
  { date: 'Tomorrow', day: 'Sat', num: '7' },
  { date: 'Dec 8', day: 'Sun', num: '8' },
  { date: 'Dec 12', day: 'Thu', num: '12' },
  { date: 'Dec 13', day: 'Fri', num: '13' },
  { date: 'Dec 14', day: 'Sat', num: '14' },
] as const;

const brunchTimes = [
  '11:00 AM',
  '11:30 AM',
  '12:00 PM',
  '12:30 PM',
  '1:00 PM',
  '1:30 PM',
  '2:00 PM',
  '2:30 PM',
  '3:00 PM',
] as const;

const dinnerTimes = [
  '6:00 PM',
  '6:30 PM',
  '7:00 PM',
  '7:30 PM',
  '8:00 PM',
  '8:30 PM',
  '9:00 PM',
  '9:30 PM',
] as const;

const partySizes = [1, 2, 3, 4, 5, 6, 7, 8] as const;

type Step = 'date' | 'time' | 'confirm';

export const DiningBookingFlow: React.FC<DiningBookingFlowProps> = ({
  open,
  onOpenChange,
  type,
  onBack,
}) => {
  const navigation = useNavigation<any>();
  const insets = useSafeAreaInsets();
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [selectedPartySize, setSelectedPartySize] = useState<number>(2);
  const [step, setStep] = useState<Step>('date');

  const title = type === 'brunch' ? 'Brunch' : 'Dinner';
  const times = useMemo(() => (type === 'brunch' ? brunchTimes : dinnerTimes), [type]);

  // Clean reset
  const reset = () => {
    setSelectedDate(null);
    setSelectedTime(null);
    setSelectedPartySize(2);
    setStep('date');
  };

  const isMounted = useRef(true);
  useEffect(() => {
    isMounted.current = true;
    return () => {
      isMounted.current = false;
    };
  }, []);

  const handleConfirm = () => {
    if (!selectedDate || !selectedTime) return;

    onOpenChange(false);
    reset();

    // Navigate to reservation screen after modal closes
    setTimeout(() => {
      navigation.navigate('Reservation', {
        reservationType: 'dining',
        diningType: type,
        date: selectedDate,
        time: selectedTime,
        partySize: selectedPartySize,
      });
    }, 300);
  };

  const handleBack = () => {
    if (step === 'time') {
      setStep('date');
      setSelectedTime(null);
      return;
    }
    if (step === 'confirm') {
      setStep('time');
      return;
    }
    onBack();
  };

  const handleOpenChange = (newOpen: boolean) => {
    if (!newOpen) reset();
    onOpenChange(newOpen);
  };

  const subtitle =
    step === 'date'
      ? 'Select a date'
      : step === 'time'
        ? `${selectedDate ?? ''} · Select a time`
        : 'Review details';

  if (!open) return null;

  return (
    <Modal
      visible={open}
      transparent
      animationType="fade"
      onRequestClose={() => handleOpenChange(false)}
      statusBarTranslucent
    >
      <Pressable style={styles.overlay} onPress={() => handleOpenChange(false)}>
        <Pressable onPress={(e) => e.stopPropagation()}>
          <Animated.View
            entering={SlideInDown.duration(300)}
            exiting={SlideOutDown.duration(300)}
            style={[styles.sheet, { paddingBottom: Math.max(insets.bottom, 16) }]}
          >
            <View style={styles.handle} />

            <View style={styles.header}>
              <Pressable
                style={({ pressed }) => [styles.backButton, pressed && styles.buttonPressed]}
                onPress={handleBack}
              >
                <Ionicons name="chevron-back" size={16} color={Colors.foreground} />
              </Pressable>

              <View style={styles.headerContent}>
                <Text style={styles.title}>Book {title}</Text>
                <Text style={styles.subtitle}>{subtitle}</Text>

                {/* Step indicators */}
                <View style={styles.stepIndicators}>
                  <View
                    style={[
                      styles.stepPill,
                      step === 'date' && styles.stepPillActive,
                      selectedDate && step !== 'date' && styles.stepPillCompleted,
                    ]}
                  >
                    {selectedDate && step !== 'date' && (
                      <Ionicons
                        name="checkmark"
                        size={12}
                        color={Colors.primary}
                        style={styles.stepPillCheckmark}
                      />
                    )}
                    <Text
                      style={[
                        styles.stepPillText,
                        step === 'date' && styles.stepPillTextActive,
                        selectedDate && step !== 'date' && styles.stepPillTextCompleted,
                      ]}
                    >
                      Date
                    </Text>
                  </View>
                  <View
                    style={[
                      styles.stepPill,
                      step === 'time' && styles.stepPillActive,
                      selectedTime && step !== 'time' && styles.stepPillCompleted,
                    ]}
                  >
                    {selectedTime && step !== 'time' && (
                      <Ionicons
                        name="checkmark"
                        size={12}
                        color={Colors.primary}
                        style={styles.stepPillCheckmark}
                      />
                    )}
                    <Text
                      style={[
                        styles.stepPillText,
                        step === 'time' && styles.stepPillTextActive,
                        selectedTime && step !== 'time' && styles.stepPillTextCompleted,
                      ]}
                    >
                      Time
                    </Text>
                  </View>
                  <View style={[styles.stepPill, step === 'confirm' && styles.stepPillActive]}>
                    <Text
                      style={[styles.stepPillText, step === 'confirm' && styles.stepPillTextActive]}
                    >
                      Confirm
                    </Text>
                  </View>
                </View>
              </View>
            </View>

            <View style={styles.content}>
              {/* Party Size (always visible) */}
              <View style={styles.partySizeSection}>
                <View style={styles.partySizeLabel}>
                  <Ionicons name="people-outline" size={16} color={Colors.mutedForeground} />
                  <Text style={styles.partySizeLabelText}>Party size</Text>
                </View>

                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={styles.partySizeScroll}
                >
                  {partySizes.map((size) => {
                    const selected = selectedPartySize === size;
                    return (
                      <Pressable
                        key={size}
                        style={({ pressed }) => [
                          styles.partySizeButton,
                          selected && styles.partySizeButtonSelected,
                          pressed && styles.partySizeButtonPressed,
                        ]}
                        onPress={() => setSelectedPartySize(size)}
                      >
                        <Text
                          style={[
                            styles.partySizeButtonText,
                            selected && styles.partySizeButtonTextSelected,
                          ]}
                        >
                          {size}
                        </Text>
                      </Pressable>
                    );
                  })}
                </ScrollView>
              </View>

              {/* STEP: DATE */}
              {step === 'date' && (
                <Animated.View entering={FadeIn.duration(220)} style={styles.stepContainer}>
                  <View style={styles.stepLabel}>
                    <Ionicons name="calendar-outline" size={16} color={Colors.mutedForeground} />
                    <Text style={styles.stepLabelText}>Select date</Text>
                  </View>

                  <View style={styles.dateGrid}>
                    {availableDates.map((d) => (
                      <Pressable
                        key={d.date}
                        style={({ pressed }) => [
                          styles.dateButton,
                          pressed && styles.buttonPressed,
                        ]}
                        onPress={() => {
                          setSelectedDate(d.date);
                          setSelectedTime(null);
                          setStep('time');
                        }}
                      >
                        <View style={styles.dateButtonContent}>
                          <Text style={styles.dateDay}>{d.day}</Text>
                          <Text style={styles.dateNum}>{d.num}</Text>
                          <Text style={styles.dateLabel}>{d.date}</Text>
                        </View>
                      </Pressable>
                    ))}
                  </View>
                </Animated.View>
              )}

              {/* STEP: TIME */}
              {step === 'time' && (
                <Animated.View entering={FadeIn.duration(220)} style={styles.stepContainer}>
                  <View style={styles.stepLabel}>
                    <Ionicons name="time-outline" size={16} color={Colors.mutedForeground} />
                    <Text style={styles.stepLabelText}>Available times</Text>
                  </View>

                  <View style={styles.timeGrid}>
                    {times.map((time) => (
                      <Pressable
                        key={time}
                        style={({ pressed }) => [
                          styles.timeButton,
                          pressed && styles.buttonPressed,
                        ]}
                        onPress={() => {
                          setSelectedTime(time);
                          setStep('confirm');
                        }}
                      >
                        <Text style={styles.timeButtonText}>{time}</Text>
                      </Pressable>
                    ))}
                  </View>

                  <Text style={styles.timeNote}>
                    Times shown are availability-based and may change.
                  </Text>
                </Animated.View>
              )}

              {/* STEP: CONFIRM */}
              {step === 'confirm' && (
                <Animated.View entering={FadeIn.duration(220)} style={styles.stepContainer}>
                  <View style={styles.confirmCard}>
                    <View style={styles.confirmRow}>
                      <Text style={styles.confirmLabel}>Type</Text>
                      <Text style={styles.confirmValue}>{title}</Text>
                    </View>

                    <View style={styles.confirmRow}>
                      <Text style={styles.confirmLabel}>Date</Text>
                      <Text style={styles.confirmValue}>{selectedDate ?? '—'}</Text>
                    </View>

                    <View style={styles.confirmRow}>
                      <Text style={styles.confirmLabel}>Time</Text>
                      <Text style={styles.confirmValue}>{selectedTime ?? '—'}</Text>
                    </View>

                    <View style={styles.confirmRow}>
                      <Text style={styles.confirmLabel}>Party</Text>
                      <Text style={styles.confirmValue}>
                        {selectedPartySize} {selectedPartySize === 1 ? 'guest' : 'guests'}
                      </Text>
                    </View>
                  </View>

                  <Pressable
                    style={({ pressed }) => [
                      styles.confirmButton,
                      (!selectedDate || !selectedTime) && styles.confirmButtonDisabled,
                      pressed && styles.buttonPressed,
                    ]}
                    onPress={handleConfirm}
                    disabled={!selectedDate || !selectedTime}
                  >
                    <Ionicons name="checkmark" size={16} color="#000000" />
                    <Text style={styles.confirmButtonText}>Confirm Reservation</Text>
                  </Pressable>

                  <Text style={styles.confirmFooter}>
                    By confirming, you agree to arrival and seating policies for {title}.
                  </Text>
                </Animated.View>
              )}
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
    maxHeight: '90%',
  },
  handle: {
    width: 40,
    height: 4,
    backgroundColor: Colors.border,
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    marginBottom: 16,
  },
  backButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 4,
  },
  buttonPressed: {
    opacity: 0.7,
    transform: [{ scale: 0.98 }],
  },
  headerContent: {
    flex: 1,
  },
  title: {
    marginBottom: 4,
    ...Typography.heading.h2,
  },
  subtitle: {
    fontSize: 14,
    color: Colors.mutedForeground,
    marginBottom: 12,
  },
  stepIndicators: {
    flexDirection: 'row',
    gap: 8,
  },
  stepPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    backgroundColor: 'rgba(0, 0, 0, 0.15)',
    gap: 4,
  },
  stepPillActive: {
    borderColor: 'rgba(212, 175, 55, 0.3)',
    backgroundColor: 'rgba(212, 175, 55, 0.1)',
  },
  stepPillCompleted: {
    borderColor: 'rgba(212, 175, 55, 0.3)',
    backgroundColor: 'rgba(212, 175, 55, 0.1)',
  },
  stepPillCheckmark: {
    marginRight: -2,
  },
  stepPillText: {
    fontSize: 11,
    fontWeight: '600',
    color: Colors.mutedForeground,
  },
  stepPillTextActive: {
    color: Colors.primary,
  },
  stepPillTextCompleted: {
    color: Colors.primary,
  },
  content: {
    gap: 24,
    paddingBottom: 32,
  },
  partySizeSection: {
    gap: 12,
  },
  partySizeLabel: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  partySizeLabelText: {
    fontSize: 14,
    color: Colors.mutedForeground,
  },
  partySizeScroll: {
    gap: 8,
    paddingHorizontal: 4,
  },
  partySizeButton: {
    width: 48,
    height: 48,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    backgroundColor: 'rgba(0, 0, 0, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  partySizeButtonSelected: {
    borderColor: 'rgba(212, 175, 55, 0.35)',
    backgroundColor: 'rgba(212, 175, 55, 0.1)',
  },
  partySizeButtonPressed: {
    opacity: 0.7,
    transform: [{ scale: 0.99 }],
  },
  partySizeButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.foreground,
  },
  partySizeButtonTextSelected: {
    color: Colors.primary,
  },
  stepContainer: {
    gap: 12,
  },
  stepLabel: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepLabelText: {
    fontSize: 14,
    color: Colors.mutedForeground,
  },
  dateGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  dateButton: {
    width: '30%',
    // aspectRatio: 1,
    borderRadius: BorderRadius.default,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    backgroundColor: 'rgba(0, 0, 0, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 12,
  },
  dateButtonContent: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  dateDay: {
    fontSize: 11,
    color: Colors.mutedForeground,
    marginBottom: 2,
  },
  dateNum: {
    marginTop: 2,
    ...Typography.heading.h2,
    textAlign: 'center',
  },
  dateLabel: {
    fontSize: 11,
    color: Colors.mutedForeground,
    marginTop: 2,
  },
  timeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  timeButton: {
    width: '30%',
    paddingVertical: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    backgroundColor: 'rgba(0, 0, 0, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  timeButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.foreground,
  },
  timeNote: {
    fontSize: 11,
    color: Colors.mutedForeground,
    marginTop: 4,
  },
  confirmCard: {
    borderRadius: 24,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.card,
    padding: 16,
    gap: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 18 },
    shadowOpacity: 0.3,
    shadowRadius: 50,
    elevation: 18,
  },
  confirmRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  confirmLabel: {
    fontSize: 14,
    color: Colors.mutedForeground,
  },
  confirmValue: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.foreground,
  },
  confirmButton: {
    ...Buttons.primary,
    height: 56,
    flexDirection: 'row',
    gap: 8,
  },
  confirmButtonDisabled: {
    opacity: 0.5,
  },
  confirmButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.primaryForeground,
  },
  confirmFooter: {
    fontSize: 11,
    color: Colors.mutedForeground,
    textAlign: 'center',
  },
});
