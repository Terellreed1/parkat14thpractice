import React, { useEffect, useMemo, useRef, useState } from 'react';
import { View, Text, StyleSheet, Modal, Pressable, TextInput } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { SlideInDown, SlideOutDown, FadeIn, FadeOut } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../../../constants/theme';
import { currentUser, events } from '../../../data/mockData';

interface ComingTonightSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: (partySize: number) => void;
}

const partySizes = [1, 2, 3, 4] as const;

const tierBenefits: Record<string, string> = {
  Gold: 'Priority check-in at the door',
  Platinum: 'Priority walk-in seating + skip the line',
  Diamond: 'Personal host greeting + reserved spot at the bar',
};

export const ComingTonightSheet: React.FC<ComingTonightSheetProps> = ({
  open,
  onOpenChange,
  onConfirm,
}) => {
  const insets = useSafeAreaInsets();
  const [selectedPartySize, setSelectedPartySize] = useState<(typeof partySizes)[number]>(1);
  const [note, setNote] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);
  const [showNote, setShowNote] = useState(false);

  // Prefer the "tonight" / featured event
  const tonightsEvent = useMemo(() => events?.[0], []);
  const memberTier = currentUser?.tier ?? 'Gold';
  const tierBenefit = tierBenefits[memberTier] || tierBenefits.Gold;

  // Prevent dangling timers
  const confirmTimerRef = useRef<NodeJS.Timeout | null>(null);
  const resetTimerRef = useRef<NodeJS.Timeout | null>(null);

  const clearTimers = () => {
    if (confirmTimerRef.current) clearTimeout(confirmTimerRef.current);
    if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
    confirmTimerRef.current = null;
    resetTimerRef.current = null;
  };

  const resetLocalState = () => {
    setShowSuccess(false);
    setSelectedPartySize(1);
    setNote('');
    setShowNote(false);
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  const handleConfirm = () => {
    clearTimers();
    setShowSuccess(true);

    // Short feedback, then call parent confirm
    confirmTimerRef.current = setTimeout(() => {
      onConfirm(selectedPartySize);

      // Reset after parent likely closes the drawer
      resetTimerRef.current = setTimeout(() => {
        resetLocalState();
      }, 250);
    }, 900);
  };

  const handleOpenChange = (newOpen: boolean) => {
    if (!newOpen) {
      clearTimers();
      resetLocalState();
    }
    onOpenChange(newOpen);
  };

  if (!open) return null;

  return (
    <Modal
      visible={open}
      transparent
      animationType="fade"
      onRequestClose={() => handleOpenChange(false)}
    >
      <Pressable style={styles.overlay} onPress={() => handleOpenChange(false)}>
        <Animated.View
          entering={SlideInDown.duration(300)}
          exiting={SlideOutDown.duration(300)}
          style={[styles.sheet, { paddingBottom: Math.max(insets.bottom, 16) }]}
        >
          <View style={styles.handle} />

          <View style={styles.header}>
            <Text style={styles.title}>Guestlist RSVP</Text>

            {/* Professional tier row */}
            <View style={styles.tierRow}>
              <View style={styles.tierBadge}>
                <Text style={styles.tierBadgeText}>{memberTier} Member</Text>
              </View>
              <Text style={styles.tierText}>Priority perks included</Text>
            </View>
          </View>

          {showSuccess ? (
            <Animated.View
              entering={FadeIn.duration(220)}
              exiting={FadeOut.duration(220)}
              style={styles.successContainer}
            >
              <Animated.View style={styles.successIcon}>
                <Ionicons name="checkmark" size={40} color="#D4AF37" />
              </Animated.View>

              <Text style={styles.successTitle}>You&apos;re on the list</Text>
              <Text style={styles.successSubtitle}>Party of {selectedPartySize} · Tonight</Text>

              <View style={styles.benefitBox}>
                <Text style={styles.benefitText}>
                  <Text style={styles.benefitLabel}>{memberTier} perk:</Text> {tierBenefit}
                </Text>
              </View>

              <Text style={styles.successFooter}>
                You can still book a table from the home screen.
              </Text>
            </Animated.View>
          ) : (
            <Animated.View
              entering={FadeIn.duration(220)}
              exiting={FadeOut.duration(220)}
              style={styles.formContainer}
            >
              {/* Tonight's Event Preview */}
              <View style={styles.eventPreview}>
                <View style={styles.eventPreviewContent}>
                  <View style={styles.eventPreviewText}>
                    <Text style={styles.eventPreviewLabel}>Tonight at The Park</Text>
                    <Text style={styles.eventPreviewTitle} numberOfLines={1}>
                      {tonightsEvent?.title ?? "Tonight's Event"}
                    </Text>
                    <Text style={styles.eventPreviewSubtitle} numberOfLines={1}>
                      {tonightsEvent?.dj ? `${tonightsEvent.dj} · ` : ''}
                      {tonightsEvent?.genre ?? 'Live'}
                    </Text>
                  </View>

                  <View style={styles.guestlistBadge}>
                    <Ionicons name="ticket-outline" size={14} color="#D4AF37" />
                    <Text style={styles.guestlistBadgeText}>Guestlist</Text>
                  </View>
                </View>
              </View>

              {/* Party Size Selector */}
              <View style={styles.partySizeSection}>
                <View style={styles.partySizeLabel}>
                  <Ionicons name="people-outline" size={16} color={Colors.mutedForeground} />
                  <Text style={styles.partySizeLabelText}>Party size</Text>
                </View>

                <View style={styles.partySizeGrid}>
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
                </View>
              </View>

              {/* Optional Note */}
              <View style={styles.noteSection}>
                {!showNote ? (
                  <Pressable style={styles.addNoteButton} onPress={() => setShowNote(true)}>
                    <Text style={styles.addNoteText}>Add a note (optional)</Text>
                    <Ionicons name="chevron-forward" size={16} color={Colors.mutedForeground} />
                  </Pressable>
                ) : (
                  <Animated.View entering={FadeIn.duration(200)}>
                    <TextInput
                      style={styles.noteInput}
                      placeholder="Any special requests?"
                      placeholderTextColor={Colors.mutedForeground}
                      value={note}
                      onChangeText={setNote}
                      multiline
                      numberOfLines={2}
                    />
                  </Animated.View>
                )}
              </View>

              {/* Member Benefit */}
              <View style={styles.benefitBox}>
                <Text style={styles.benefitText}>
                  <Text style={styles.benefitLabel}>{memberTier} perk:</Text> {tierBenefit}
                </Text>
              </View>

              {/* Confirm */}
              <Pressable
                style={({ pressed }) => [styles.confirmButton, pressed && styles.buttonPressed]}
                onPress={handleConfirm}
              >
                <Text style={styles.confirmButtonText}>Confirm RSVP</Text>
              </Pressable>

              <Text style={styles.footer}>
                RSVP helps prioritize entry. Tables are booked separately.
              </Text>
            </Animated.View>
          )}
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
    backgroundColor: Colors.background,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingTop: 12,
    paddingHorizontal: 24,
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
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    color: Colors.foreground,
    marginBottom: 4,
  },
  tierRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 4,
  },
  tierBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
  },
  tierBadgeText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#D4AF37',
  },
  tierText: {
    fontSize: 11,
    color: Colors.mutedForeground,
  },
  successContainer: {
    alignItems: 'center',
    paddingVertical: 32,
  },
  successIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.25)',
    backgroundColor: 'rgba(212, 175, 55, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  successTitle: {
    fontSize: 24,
    fontWeight: '600',
    color: Colors.foreground,
    marginBottom: 8,
  },
  successSubtitle: {
    fontSize: 14,
    color: Colors.mutedForeground,
    marginBottom: 16,
  },
  formContainer: {
    gap: 24,
    paddingBottom: 32,
  },
  eventPreview: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
    padding: 16,
  },
  eventPreviewContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 12,
  },
  eventPreviewText: {
    flex: 1,
  },
  eventPreviewLabel: {
    fontSize: 11,
    color: Colors.mutedForeground,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  eventPreviewTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.foreground,
    marginBottom: 2,
  },
  eventPreviewSubtitle: {
    fontSize: 14,
    color: Colors.mutedForeground,
    marginTop: 2,
  },
  guestlistBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.25)',
    backgroundColor: 'rgba(212, 175, 55, 0.1)',
    gap: 6,
  },
  guestlistBadgeText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#D4AF37',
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
    fontWeight: '500',
    color: Colors.foreground,
  },
  partySizeGrid: {
    flexDirection: 'row',
    gap: 8,
  },
  partySizeButton: {
    flex: 1,
    height: 48,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    backgroundColor: 'rgba(0, 0, 0, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  partySizeButtonSelected: {
    borderColor: 'rgba(212, 175, 55, 0.4)',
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
  noteSection: {
    gap: 8,
  },
  addNoteButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    alignSelf: 'flex-start',
  },
  addNoteText: {
    fontSize: 14,
    color: Colors.mutedForeground,
  },
  noteInput: {
    minHeight: 80,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.card,
    padding: 12,
    fontSize: 14,
    color: Colors.foreground,
    textAlignVertical: 'top',
  },
  benefitBox: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.card,
    padding: 12,
    alignItems: 'center',
  },
  benefitText: {
    fontSize: 14,
    color: Colors.foreground,
    textAlign: 'center',
  },
  benefitLabel: {
    color: Colors.primary,
    fontWeight: '600',
  },
  confirmButton: {
    height: 56,
    backgroundColor: '#D4AF37',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonPressed: {
    opacity: 0.8,
    transform: [{ scale: 0.99 }],
  },
  confirmButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.primaryForeground,
  },
  footer: {
    fontSize: 11,
    color: Colors.mutedForeground,
    textAlign: 'center',
  },
  successFooter: {
    fontSize: 11,
    color: Colors.mutedForeground,
    marginTop: 16,
  },
});
