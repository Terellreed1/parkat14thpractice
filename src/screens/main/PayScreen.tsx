import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  TextInput,
  Modal,
  ActivityIndicator,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import {
  Wine,
  Utensils,
  GlassWater,
  Ticket,
  CreditCard,
  ChevronRight,
  Info,
  Headset,
} from 'lucide-react-native';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '../../../constants/theme';

// ============================================================================
// TYPES
// ============================================================================

interface PendingTip {
  id: string;
  bartenderName: string;
  drinkCount: number;
  timestamp: string;
  date: string;
}

interface PurchaseItem {
  id: string;
  title: string;
  date: string;
  type: 'table' | 'brunch' | 'drinks' | 'event';
  amount: number;
  status?: 'completed' | 'refunded';
}

// ============================================================================
// MOCK DATA
// ============================================================================

const mockPendingTips: PendingTip[] = [
  {
    id: 'tip-1',
    bartenderName: 'Marcus',
    drinkCount: 1,
    timestamp: '9:45 PM',
    date: 'Tonight',
  },
  {
    id: 'tip-2',
    bartenderName: 'Sarah',
    drinkCount: 1,
    timestamp: '8:30 PM',
    date: 'Tonight',
  },
];

const mockPurchaseHistory: PurchaseItem[] = [
  { id: '1', title: 'Table Service - Booth 12', date: 'Dec 6, 2024', type: 'table', amount: 1500 },
  { id: '2', title: 'Sunday Brunch', date: 'Dec 1, 2024', type: 'brunch', amount: 85 },
  { id: '3', title: 'Complimentary Drinks', date: 'Nov 29, 2024', type: 'drinks', amount: 0 },
  { id: '4', title: 'NYE 2025 Tickets', date: 'Nov 15, 2024', type: 'event', amount: 250 },
  {
    id: '5',
    title: 'Table Service - VIP',
    date: 'Nov 10, 2024',
    type: 'table',
    amount: 2000,
    status: 'refunded',
  },
];

// ============================================================================
// TIP MODAL COMPONENT
// ============================================================================

interface TipModalProps {
  visible: boolean;
  tip: PendingTip;
  onTip: (amount: number) => void;
  onSkip: () => void;
}

const formatMoney = (value: string): string => {
  // Remove non-numeric except decimal
  const cleaned = value.replace(/[^0-9.]/g, '');
  // Only allow one decimal point
  const parts = cleaned.split('.');
  let integerPart = parts[0] || '';
  const decimalPart = parts[1];

  // Add commas to integer part
  integerPart = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',');

  // Limit to 2 decimal places
  if (decimalPart !== undefined) {
    return integerPart + '.' + decimalPart.slice(0, 2);
  }
  return integerPart;
};

const TipModal: React.FC<TipModalProps> = ({ visible, tip, onTip, onSkip: _onSkip }) => {
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);
  const [customAmount, setCustomAmount] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const suggestedAmounts = [3, 5, 7];

  const handleTip = async (amount: number) => {
    setIsProcessing(true);
    await new Promise((resolve) => setTimeout(resolve, 500));
    setIsProcessing(false);
    setSelectedAmount(null);
    setCustomAmount('');
    onTip(amount);
  };

  const handleCustomTip = () => {
    const amount = parseFloat(customAmount.replace(/,/g, ''));
    if (amount >= 3) {
      handleTip(amount);
    }
  };

  const displayAmount = selectedAmount || parseFloat(customAmount.replace(/,/g, '')) || 0;

  return (
    <Modal visible={visible} transparent animationType="fade">
      <Pressable style={styles.modalOverlay} onPress={() => {}}>
        <Animated.View entering={FadeInDown.duration(300)} style={styles.modalContent}>
          <Pressable onPress={(e) => e.stopPropagation()}>
            {/* Header */}
            <View style={styles.modalHeader}>
              <View style={styles.modalIconContainer}>
                <GlassWater size={32} color={Colors.primary} />
              </View>
              <Text style={styles.modalTitle}>Add a Tip for {tip.bartenderName}?</Text>
              <Text style={styles.modalSubtitle}>
                {tip.drinkCount} complimentary {tip.drinkCount === 1 ? 'drink' : 'drinks'} •{' '}
                {tip.date} at {tip.timestamp}
              </Text>
            </View>

            {/* Suggested Amounts */}
            <View style={styles.tipSection}>
              <Text style={styles.tipSectionLabel}>Select tip amount</Text>
              <View style={styles.tipAmountsGrid}>
                {suggestedAmounts.map((amount) => (
                  <Pressable
                    key={amount}
                    style={[
                      styles.tipAmountButton,
                      selectedAmount === amount && styles.tipAmountButtonSelected,
                      isProcessing && styles.disabled,
                    ]}
                    onPress={() => {
                      setSelectedAmount(amount);
                      setCustomAmount('');
                    }}
                    disabled={isProcessing}
                  >
                    <Text
                      style={[
                        styles.tipAmountText,
                        selectedAmount === amount && styles.tipAmountTextSelected,
                      ]}
                    >
                      ${amount}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </View>

            {/* Custom Amount */}
            <View style={styles.customAmountSection}>
              <Text style={styles.tipSectionLabel}>Or enter custom amount ($3 min)</Text>
              <View style={styles.customInputContainer}>
                <Text style={styles.currencySymbol}>$</Text>
                <TextInput
                  style={styles.customInput}
                  value={customAmount}
                  onChangeText={(text) => {
                    setCustomAmount(formatMoney(text));
                    setSelectedAmount(null);
                  }}
                  placeholder="0.00"
                  placeholderTextColor={Colors.mutedForeground}
                  keyboardType="decimal-pad"
                  editable={!isProcessing}
                />
              </View>
            </View>

            {/* Action Buttons */}
            <View style={styles.modalActions}>
              <Pressable
                style={[
                  styles.tipButton,
                  !selectedAmount && !customAmount && styles.tipButtonDisabled,
                ]}
                onPress={() => {
                  if (customAmount) handleCustomTip();
                  else if (selectedAmount) handleTip(selectedAmount);
                }}
                disabled={
                  (!selectedAmount && (!customAmount || parseFloat(customAmount) < 3)) ||
                  isProcessing
                }
              >
                {isProcessing ? (
                  <ActivityIndicator color={Colors.primaryForeground} />
                ) : (
                  <Text style={styles.tipButtonText}>
                    {displayAmount >= 3
                      ? `Tip $${displayAmount.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`
                      : 'Select a tip amount'}
                  </Text>
                )}
              </Pressable>
              {/* <Pressable
                style={styles.skipButton}
                onPress={onSkip}
                disabled={isProcessing}
              >
                <Text style={styles.skipButtonText}>Skip for Now</Text>
              </Pressable> */}
            </View>

            {/* Info Text */}
            <Text style={styles.modalFooter}>
              100% of your tip goes directly to {tip.bartenderName}
            </Text>
          </Pressable>
        </Animated.View>
      </Pressable>
    </Modal>
  );
};

// ============================================================================
// ICON HELPER
// ============================================================================

const getPayIcon = (type: string) => {
  switch (type) {
    case 'table':
      return Wine;
    case 'brunch':
      return Utensils;
    case 'drinks':
      return GlassWater;
    default:
      return Ticket;
  }
};

// ============================================================================
// MAIN COMPONENT
// ============================================================================

export default function PayScreen() {
  const insets = useSafeAreaInsets();
  const [showDrinkInfo, setShowDrinkInfo] = useState(false);
  const [pendingTips, setPendingTips] = useState<PendingTip[]>(mockPendingTips);
  const [currentTipIndex] = useState(0);

  const handleTip = (amount: number) => {
    console.log(`Tipped $${amount} for ${pendingTips[currentTipIndex].bartenderName}`);
    setPendingTips((prev) => prev.filter((_, index) => index !== currentTipIndex));
  };

  const handleSkip = () => {
    setPendingTips((prev) => prev.filter((_, index) => index !== currentTipIndex));
  };

  // Calculate drink balance
  const totalDrinks = 3;
  const totalDrinksUsed = pendingTips.reduce((sum, tip) => sum + tip.drinkCount, 0);
  const drinksRemaining = totalDrinks - totalDrinksUsed;

  const showTipModal = pendingTips.length > 0;
  const currentTip = showTipModal ? pendingTips[currentTipIndex] : null;

  return (
    <View style={styles.container}>
      {/* Tip Modal */}
      {currentTip && (
        <TipModal visible={showTipModal} tip={currentTip} onTip={handleTip} onSkip={handleSkip} />
      )}

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.contentContainer,
          { paddingTop: insets.top + 18, paddingBottom: insets.bottom + 100 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <Animated.View entering={FadeInDown.delay(0).duration(350)}>
          <Text style={styles.title}>Park Pay</Text>
          <Text style={styles.subtitle}>Your drinks & payment history</Text>
        </Animated.View>

        {/* Complimentary Drinks Balance */}
        <Animated.View
          entering={FadeInDown.delay(60).duration(350)}
          style={[styles.glassCard, styles.drinksCard]}
        >
          <View style={styles.drinksHeader}>
            <View style={styles.drinksHeaderLeft}>
              <View style={styles.drinksIconContainer}>
                <Wine size={24} color={Colors.primary} />
              </View>
              <View>
                <Text style={styles.drinksTitle}>Complimentary Drinks</Text>
                <Text style={styles.drinksSubtitle}>Member benefit</Text>
              </View>
            </View>
            <Pressable style={styles.infoButton} onPress={() => setShowDrinkInfo(!showDrinkInfo)}>
              <Info size={16} color={Colors.mutedForeground} />
            </Pressable>
          </View>

          {/* Drink Balance Visual */}
          <View style={styles.drinkBalanceVisual}>
            {[...Array(totalDrinks)].map((_, i) => (
              <View
                key={i}
                style={[
                  styles.drinkSlot,
                  i < totalDrinksUsed ? styles.drinkSlotUsed : styles.drinkSlotAvailable,
                ]}
              >
                <GlassWater
                  size={24}
                  color={i < totalDrinksUsed ? Colors.mutedForeground : Colors.primary}
                />
              </View>
            ))}
          </View>

          <View style={styles.drinkBalanceFooter}>
            <View>
              <Text style={styles.drinksRemaining}>{drinksRemaining} remaining</Text>
              <Text style={styles.drinksResetDate}>Resets: Tonight at close</Text>
            </View>
            <Text style={styles.drinksUsed}>
              {totalDrinksUsed} of {totalDrinks} used
            </Text>
          </View>

          {/* Info Dropdown */}
          {showDrinkInfo && (
            <Animated.View entering={FadeIn.duration(200)} style={styles.infoDropdown}>
              <Text style={styles.infoText}>
                As a member, you receive 3 complimentary drinks per night. Present your membership
                at the bar to redeem. Drinks reset at venue close each night.
              </Text>
            </Animated.View>
          )}
        </Animated.View>

        {/* How It Works */}
        <Animated.View entering={FadeInDown.delay(90).duration(350)} style={styles.glassCard}>
          <Text style={styles.sectionTitle}>How to Use Your Drinks</Text>
          <View style={styles.stepsContainer}>
            {[
              'Open your Apple Wallet and tap at the bar terminal',
              'Order your drink - bartender will see your member status',
              'Make sure to tip and have fun!',
            ].map((step, index) => (
              <View key={index} style={styles.stepRow}>
                <View style={styles.stepNumber}>
                  <Text style={styles.stepNumberText}>{index + 1}</Text>
                </View>
                <Text style={styles.stepText}>{step}</Text>
              </View>
            ))}
          </View>
        </Animated.View>

        {/* Payment Methods */}
        <Animated.View entering={FadeInDown.delay(120).duration(350)}>
          <Pressable style={styles.paymentMethodsButton}>
            <View style={styles.paymentMethodsLeft}>
              <View style={styles.paymentMethodsIcon}>
                <CreditCard size={20} color={Colors.primary} />
              </View>
              <View>
                <Text style={styles.paymentMethodsTitle}>Payment Methods</Text>
                <Text style={styles.paymentMethodsSubtitle}>Manage cards for purchases</Text>
              </View>
            </View>
            <ChevronRight size={20} color={Colors.mutedForeground} />
          </Pressable>
        </Animated.View>

        {/* Recent Receipts */}
        <Animated.View entering={FadeInDown.delay(150).duration(350)}>
          <View style={styles.receiptsHeader}>
            <Text style={styles.receiptsTitle}>Recent Receipts</Text>
            <Pressable>
              <Text style={styles.viewAllText}>View All</Text>
            </Pressable>
          </View>

          <View style={styles.receiptsList}>
            {mockPurchaseHistory.slice(0, 5).map((item, index) => (
              <Animated.View
                key={item.id}
                entering={FadeInDown.delay(150 + index * 30).duration(300)}
                style={styles.receiptItem}
              >
                {(() => {
                  const IconComponent = getPayIcon(item.type);
                  return (
                    <View style={styles.receiptIconContainer}>
                      <IconComponent size={20} color={Colors.primary} />
                    </View>
                  );
                })()}
                <View style={styles.receiptInfo}>
                  <Text style={styles.receiptTitle} numberOfLines={1}>
                    {item.title}
                  </Text>
                  <Text style={styles.receiptDate}>{item.date}</Text>
                </View>
                <View style={styles.receiptAmount}>
                  <Text
                    style={[
                      styles.receiptAmountText,
                      item.status === 'refunded' && styles.receiptAmountRefunded,
                      item.amount === 0 && styles.receiptAmountFree,
                    ]}
                  >
                    {item.amount > 0 ? `$${item.amount}` : 'Free'}
                  </Text>
                  {item.status === 'refunded' && <Text style={styles.refundedLabel}>Refunded</Text>}
                </View>
              </Animated.View>
            ))}
          </View>
        </Animated.View>

        {/* Questions About Billing */}
        <Animated.View entering={FadeInDown.delay(180).duration(350)} style={styles.glassCard}>
          <View style={styles.conciergeHeader}>
            <View style={styles.conciergeIconContainer}>
              <Headset size={20} color={Colors.gold} />
            </View>
            <View>
              <Text style={styles.conciergeTitle}>Questions About Billing?</Text>
              <Text style={styles.conciergeSubtitle}>Our concierge can help</Text>
            </View>
          </View>
          <Pressable style={styles.conciergeButton}>
            <Text style={styles.conciergeButtonText}>Contact Concierge</Text>
          </Pressable>
        </Animated.View>

        {/* Footer Note */}
        <Animated.View entering={FadeInDown.delay(210).duration(350)} style={styles.footerNote}>
          <Text style={styles.footerNoteText}>
            Additional purchases at the venue are handled by staff.
          </Text>
          <Text style={styles.footerNoteText}>
            Your membership card is linked to your payment method.
          </Text>
        </Animated.View>
      </ScrollView>
    </View>
  );
}

// ============================================================================
// STYLES
// ============================================================================

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    paddingHorizontal: Spacing.md,
    gap: Spacing.lg,
  },

  // Header
  title: {
    ...Typography.display.lg,
    color: Colors.foreground,
  },
  subtitle: {
    ...Typography.body.md,
    color: Colors.mutedForeground,
    marginTop: 4,
  },

  // Glass Card - matches web's glass-card class
  glassCard: {
    backgroundColor: 'rgba(18, 18, 18, 0.8)', // bg-card/80
    borderRadius: BorderRadius['2xl'],
    borderWidth: 1,
    borderColor: 'rgba(51, 51, 51, 0.5)', // border-border/50
    padding: 20,
  },

  // Drinks Card
  drinksCard: {
    borderColor: 'rgba(212, 175, 55, 0.25)',
  },
  drinksHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Spacing.md,
  },
  drinksHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  drinksIconContainer: {
    width: 48,
    height: 48,
    borderRadius: BorderRadius.lg,
    backgroundColor: 'rgba(212, 175, 55, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.25)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  drinksTitle: {
    ...Typography.body.lg,
    fontWeight: '600',
    color: Colors.foreground,
  },
  drinksSubtitle: {
    ...Typography.body.sm,
    color: Colors.mutedForeground,
  },
  infoButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  // Drink Balance Visual
  drinkBalanceVisual: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: Spacing.md,
  },
  drinkSlot: {
    flex: 1,
    height: 64,
    borderRadius: BorderRadius.lg,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  drinkSlotUsed: {
    borderColor: 'rgba(255, 255, 255, 0.1)',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },
  drinkSlotAvailable: {
    borderColor: 'rgba(212, 175, 55, 0.4)',
    backgroundColor: 'rgba(212, 175, 55, 0.1)',
  },
  drinkBalanceFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  drinksRemaining: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.primary,
  },
  drinksResetDate: {
    ...Typography.body.sm,
    color: Colors.mutedForeground,
  },
  drinksUsed: {
    ...Typography.body.sm,
    color: Colors.mutedForeground,
  },
  infoDropdown: {
    marginTop: Spacing.md,
    paddingTop: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
  },
  infoText: {
    ...Typography.body.sm,
    color: Colors.mutedForeground,
  },

  // Section Title
  sectionTitle: {
    ...Typography.heading.h4,
    fontWeight: '600',
    color: Colors.foreground,
    marginBottom: 12,
  },

  // Steps
  stepsContainer: {
    gap: 12,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  stepNumber: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(212, 175, 55, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  stepNumberText: {
    ...Typography.body.sm,
    fontWeight: '700',
    color: Colors.primary,
  },
  stepText: {
    ...Typography.body.md,
    color: Colors.mutedForeground,
    flex: 1,
  },

  // Payment Methods Button
  paymentMethodsButton: {
    backgroundColor: 'rgba(18, 18, 18, 0.8)',
    borderRadius: BorderRadius['2xl'],
    borderWidth: 1,
    borderColor: 'rgba(51, 51, 51, 0.5)',
    padding: Spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  paymentMethodsLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  paymentMethodsIcon: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  paymentMethodsTitle: {
    ...Typography.body.md,
    fontWeight: '600',
    color: Colors.foreground,
  },
  paymentMethodsSubtitle: {
    ...Typography.body.sm,
    color: Colors.mutedForeground,
  },

  // Receipts
  receiptsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  receiptsTitle: {
    ...Typography.heading.h3,
    color: Colors.foreground,
  },
  viewAllText: {
    ...Typography.body.sm,
    color: Colors.primary,
    fontWeight: '500',
  },
  receiptsList: {
    gap: 8,
  },
  receiptItem: {
    backgroundColor: 'rgba(18, 18, 18, 0.8)',
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    borderColor: 'rgba(51, 51, 51, 0.6)', // border-border/60
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  receiptIconContainer: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.md,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  receiptInfo: {
    flex: 1,
    minWidth: 0,
  },
  receiptTitle: {
    ...Typography.body.md,
    fontWeight: '500',
    color: Colors.foreground,
  },
  receiptDate: {
    ...Typography.body.sm,
    color: Colors.mutedForeground,
  },
  receiptAmount: {
    alignItems: 'flex-end',
  },
  receiptAmountText: {
    ...Typography.body.md,
    fontWeight: '600',
    color: Colors.foreground,
  },
  receiptAmountRefunded: {
    color: Colors.mutedForeground,
    textDecorationLine: 'line-through',
  },
  receiptAmountFree: {
    color: '#22C55E',
  },
  refundedLabel: {
    fontSize: 10,
    color: Colors.gold,
  },

  // Concierge
  conciergeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
  },
  conciergeIconContainer: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.md,
    backgroundColor: 'rgba(212, 175, 55, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  conciergeTitle: {
    ...Typography.heading.h5,
    fontSize: 14,
  },
  conciergeSubtitle: {
    ...Typography.body.sm,
    color: Colors.mutedForeground,
  },
  conciergeButton: {
    height: 44,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  conciergeButtonText: {
    ...Typography.body.lg,
    fontWeight: '500',
    color: Colors.foreground,
  },

  // Footer Note
  footerNote: {
    alignItems: 'center',
    paddingVertical: 8,
  },
  footerNoteText: {
    ...Typography.body.sm,
    color: Colors.mutedForeground,
    textAlign: 'center',
  },

  // Modal
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: Colors.card,
    borderTopLeftRadius: BorderRadius['2xl'],
    borderTopRightRadius: BorderRadius['2xl'],
    padding: Spacing.lg,
    ...Shadows.card,
  },
  modalHeader: {
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  modalIconContainer: {
    width: 64,
    height: 64,
    borderRadius: BorderRadius.lg,
    backgroundColor: 'rgba(212, 175, 55, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.25)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  modalTitle: {
    ...Typography.heading.h2,
    color: Colors.foreground,
    textAlign: 'center',
    marginBottom: 8,
  },
  modalSubtitle: {
    ...Typography.body.sm,
    color: Colors.mutedForeground,
    textAlign: 'center',
  },

  // Tip Section
  tipSection: {
    marginBottom: Spacing.lg,
  },
  tipSectionLabel: {
    ...Typography.body.sm,
    fontWeight: '500',
    color: Colors.mutedForeground,
    textAlign: 'center',
    marginBottom: 12,
  },
  tipAmountsGrid: {
    flexDirection: 'row',
    gap: 8,
  },
  tipAmountButton: {
    flex: 1,
    height: 64,
    borderRadius: BorderRadius.lg,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.15)',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  tipAmountButtonSelected: {
    borderColor: Colors.primary,
    backgroundColor: 'rgba(212, 175, 55, 0.15)',
  },
  tipAmountText: {
    ...Typography.body.lg,
    fontWeight: '600',
    color: Colors.foreground,
  },
  tipAmountTextSelected: {
    color: Colors.primary,
  },
  disabled: {
    opacity: 0.5,
  },

  // Custom Amount
  customAmountSection: {
    marginBottom: Spacing.lg,
  },
  customInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 48,
    borderRadius: BorderRadius.lg,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.15)',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    paddingHorizontal: Spacing.md,
  },
  currencySymbol: {
    ...Typography.body.lg,
    color: Colors.mutedForeground,
    marginRight: 4,
  },
  customInput: {
    flex: 1,
    ...Typography.body.lg,
    color: Colors.foreground,
  },

  // Modal Actions
  modalActions: {
    gap: 8,
    marginBottom: Spacing.md,
  },
  tipButton: {
    height: 48,
    borderRadius: BorderRadius.lg,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tipButtonDisabled: {
    opacity: 0.5,
  },
  tipButtonText: {
    ...Typography.body.lg,
    fontWeight: '600',
    color: Colors.primaryForeground,
  },
  skipButton: {
    height: 48,
    borderRadius: BorderRadius.lg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  skipButtonText: {
    ...Typography.body.lg,
    color: Colors.foreground,
  },

  // Modal Footer
  modalFooter: {
    ...Typography.body.sm,
    color: Colors.mutedForeground,
    textAlign: 'center',
  },
});
