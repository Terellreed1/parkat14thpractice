import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Image,
  TextInput,
  Share,
} from 'react-native';
import * as Clipboard from 'expo-clipboard';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import Animated, { FadeInDown, FadeIn, useReducedMotion } from 'react-native-reanimated';
import {
  ChevronRight,
  CreditCard,
  Bell,
  Shield,
  HelpCircle,
  LogOut,
  Wallet,
  Settings,
  Award,
  History,
  Calendar,
  Wine,
  Utensils,
  Ticket,
  ChevronDown,
  ChevronUp,
  Edit3,
  X as XIcon,
  Copy,
  Check,
  Share2,
  Users,
  Phone,
  AlertTriangle,
  Headset,
  Mail,
  User,
} from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import MaskedView from '@react-native-masked-view/masked-view';
import { useSessionStore } from '../../store/sessionStore';
import { Colors, Typography } from '../../utils/theme';
import { useBottomNavHeight } from '../../hooks/use-bottom-nav-height';
import { currentUser } from '../../data/mockData';

// Add missing data to mockData inline (would normally be in mockData.ts)
const purchaseHistory = [
  {
    id: 'ph-001',
    type: 'event',
    title: 'Friday Night Lights',
    date: 'Dec 6, 2024',
    amount: 0,
    status: 'completed',
    ticketCount: 2,
  },
  {
    id: 'ph-002',
    type: 'table',
    title: 'Booth 12 - Mezzanine',
    date: 'Nov 30, 2024',
    amount: 2850,
    status: 'completed',
    bottles: ['Don Julio 1942', 'Moët & Chandon'],
  },
  {
    id: 'ph-003',
    type: 'event',
    title: 'Thanksgiving Eve Party',
    date: 'Nov 27, 2024',
    amount: 0,
    status: 'completed',
    ticketCount: 4,
  },
  {
    id: 'ph-004',
    type: 'table',
    title: 'VIP Section A',
    date: 'Nov 23, 2024',
    amount: 4200,
    status: 'completed',
    bottles: ['Ace of Spades', 'Grey Goose'],
  },
  {
    id: 'ph-005',
    type: 'brunch',
    title: 'Sunday Brunch',
    date: 'Nov 17, 2024',
    amount: 180,
    status: 'completed',
  },
  {
    id: 'ph-006',
    type: 'event',
    title: 'Halloween Masquerade',
    date: 'Oct 31, 2024',
    amount: 0,
    status: 'refunded',
    ticketCount: 2,
  },
] as const;

const userReservations = [
  {
    id: 'res-001',
    eventTitle: 'NEWPERCENT: A Christmas Movie',
    table: 'Booth 12',
    floor: 'Mezzanine',
    date: 'Tonight',
    time: '10:30 PM',
    partySize: 6,
    status: 'confirmed',
    canModify: true,
    canCancel: true,
  },
  {
    id: 'res-002',
    eventTitle: 'NYE 2026',
    date: 'Tuesday, Dec 31',
    time: '9:00 PM',
    partySize: 4,
    status: 'confirmed',
    canModify: true,
    canCancel: true,
  },
];

const tierUI = {
  Guest: {
    badge: Colors.mutedForeground,
    icon: Colors.mutedForeground,
    gradient: ['rgba(161,161,170,0.9)', 'rgba(82,82,91,0.9)'] as const,
    cardGradient: ['rgba(161,161,170,0.15)', 'rgba(255,255,255,0.05)', 'transparent'] as const,
  },
  Bronze: {
    badge: '#CD7F32',
    icon: '#CD7F32',
    gradient: ['rgba(205,127,50,0.9)', 'rgba(139,69,19,0.9)'] as const,
    cardGradient: ['rgba(205,127,50,0.2)', 'rgba(255,255,255,0.05)', 'transparent'] as const,
  },
  Silver: {
    badge: '#E6E6E6',
    icon: '#E6E6E6',
    gradient: ['rgba(226,232,240,0.9)', 'rgba(100,116,139,0.9)'] as const,
    cardGradient: ['rgba(226,232,240,0.15)', 'rgba(255,255,255,0.05)', 'transparent'] as const,
  },
  Gold: {
    badge: '#FFD700',
    icon: '#FFD700',
    gradient: ['rgba(255,215,0,0.9)', 'rgba(184,134,11,0.9)'] as const,
    cardGradient: ['rgba(255,215,0,0.2)', 'rgba(255,255,255,0.05)', 'transparent'] as const,
  },
} as const;

const menuItems = [
  { icon: CreditCard, label: 'Payment Methods', path: 'PaymentMethods' },
  { icon: Bell, label: 'Notifications', path: 'Notifications' },
  { icon: Award, label: 'Membership & Rewards', path: 'Membership' },
  { icon: Wallet, label: 'Apple Wallet', path: 'Wallet' },
  { icon: Settings, label: 'Preferences', path: 'Preferences' },
  { icon: Shield, label: 'Privacy & Security', path: 'Security' },
  { icon: HelpCircle, label: 'Help & Support', path: 'Support' },
] as const;

const MAX_CANCELLATIONS = 5;
const userCancellationCount = 2;

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();
  const { signOut } = useSessionStore();
  const reduceMotion = useReducedMotion();
  const bottomNavHeight = useBottomNavHeight();

  const [showHistory, setShowHistory] = useState(false);
  const [showReservations, setShowReservations] = useState(false);
  const [showReferral, setShowReferral] = useState(false);
  const [showEditProfile, setShowEditProfile] = useState(false);
  const [cancellingId, setCancellingId] = useState<string | null>(null);
  const [reservations, setReservations] = useState([...userReservations]);
  const [copied, setCopied] = useState(false);
  const [editEmail, setEditEmail] = useState(currentUser.email || '');
  const [emailSaved, setEmailSaved] = useState(false);

  const tier = (currentUser.tier as keyof typeof tierUI) || 'Gold';
  const ui = tierUI[tier];
  const cancellationsRemaining = MAX_CANCELLATIONS - userCancellationCount;
  const referralLink = `https://park14.com/join?ref=${currentUser.id}`;

  const totalSpendLabel = useMemo(() => {
    const n = Number(currentUser.totalSpend || 0);
    if (!Number.isFinite(n)) return '$0';
    if (n >= 1000) return `$${(n / 1000).toFixed(1)}k`;
    return `$${n.toFixed(0)}`;
  }, []);

  const handleSignOut = async () => {
    await signOut();
  };

  const handleCopyReferralLink = () => {
    Clipboard.setStringAsync(referralLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShareReferral = async () => {
    try {
      await Share.share({
        message: `I'm a member at The Park! If you're interested in joining, apply here: ${referralLink}`,
        url: referralLink,
      });
    } catch {
      handleCopyReferralLink();
    }
  };

  const handleCancelReservation = (resId: string) => {
    setCancellingId(resId);
  };

  const confirmCancelReservation = (resId: string) => {
    setReservations((prev) => prev.filter((r) => r.id !== resId));
    setCancellingId(null);
  };

  const handleSaveEmail = () => {
    setEmailSaved(true);
    setTimeout(() => setEmailSaved(false), 2000);
  };

  const getHistoryIcon = (type: string) => {
    switch (type) {
      case 'table':
        return Wine;
      case 'brunch':
        return Utensils;
      default:
        return Ticket;
    }
  };

  const AnimatedView = reduceMotion ? View : Animated.View;

  return (
    <ScrollView
      style={[styles.container, { paddingTop: insets.top + 18 }]}
      contentContainerStyle={{ paddingBottom: bottomNavHeight + 22 }}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <AnimatedView
        entering={reduceMotion ? undefined : FadeInDown.delay(0).duration(350)}
        style={styles.header}
      >
        <View style={styles.avatarContainer}>
          <View
            style={[styles.avatarGlow, { shadowColor: Colors.gold, backgroundColor: Colors.gold }]}
          />
          <Image
            source={{ uri: currentUser.avatar }}
            style={[styles.avatar, { borderColor: ui.badge + '40' }]}
          />
          <View style={styles.tierBadge}>
            <View style={styles.tierBadgeInner}>
              <MaskedView maskElement={<Text style={styles.tierText}>{tier}</Text>}>
                <LinearGradient
                  colors={[...ui.gradient]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                >
                  <Text style={[styles.tierText, { opacity: 0 }]}>{tier}</Text>
                </LinearGradient>
              </MaskedView>
            </View>
          </View>
        </View>
        <Text style={styles.userName}>{currentUser.name}</Text>
        <Text style={styles.memberSince}>Member since {currentUser.memberSince}</Text>

        <Pressable onPress={() => setShowEditProfile(!showEditProfile)} style={styles.editButton}>
          <Edit3 size={12} color={Colors.primary} />
          <Text style={styles.editButtonText}>Edit Profile</Text>
        </Pressable>
      </AnimatedView>

      {/* Edit Profile Section */}
      {showEditProfile && (
        <AnimatedView entering={FadeIn.duration(200)} style={styles.editSection}>
          <Text style={styles.editSectionTitle}>Edit Profile</Text>

          <View style={styles.fieldContainer}>
            <View style={styles.fieldLabel}>
              <Mail size={12} color={Colors.mutedForeground} />
              <Text style={styles.fieldLabelText}>Email Address</Text>
            </View>
            <View style={styles.emailRow}>
              <TextInput
                style={styles.input}
                value={editEmail}
                onChangeText={setEditEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                placeholderTextColor={Colors.mutedForeground}
              />
              <Pressable
                style={[styles.saveButton, emailSaved && styles.savedButton]}
                onPress={handleSaveEmail}
              >
                {emailSaved ? (
                  <Check size={16} color="#22C55E" />
                ) : (
                  <Text style={styles.saveButtonText}>Save</Text>
                )}
              </Pressable>
            </View>
          </View>

          <View style={styles.fieldContainer}>
            <View style={styles.fieldLabel}>
              <User size={12} color={Colors.mutedForeground} />
              <Text style={styles.fieldLabelText}>Name</Text>
            </View>
            <View style={styles.readOnlyField}>
              <Text style={styles.readOnlyValue}>{currentUser.name}</Text>
              <Text style={styles.readOnlyHint}>Contact concierge to change</Text>
            </View>
          </View>

          <View style={styles.fieldContainer}>
            <View style={styles.fieldLabel}>
              <Phone size={12} color={Colors.mutedForeground} />
              <Text style={styles.fieldLabelText}>Phone Number</Text>
            </View>
            <View style={styles.readOnlyField}>
              <Text style={styles.readOnlyValue}>{currentUser.phone || '(202) 555-0123'}</Text>
              <Text style={styles.readOnlyHint}>Contact concierge to change</Text>
            </View>
          </View>

          <View style={styles.conciergeSection}>
            <Text style={styles.conciergeHint}>
              Need to update your name, phone, or photo? Contact your concierge.
            </Text>
            <Pressable style={styles.conciergeButton}>
              <Headset size={16} color={Colors.foreground} />
              <Text style={styles.conciergeButtonText}>Contact Concierge</Text>
            </Pressable>
          </View>
        </AnimatedView>
      )}

      {/* Stats */}
      <AnimatedView
        entering={reduceMotion ? undefined : FadeInDown.delay(60).duration(350)}
        style={styles.statsRow}
      >
        <View style={styles.statCard}>
          <Text style={[styles.statValue, { color: ui.icon }]}>{currentUser.visits}</Text>
          <Text style={styles.statLabel}>Visits</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={[styles.statValue, { color: ui.icon }]}>{totalSpendLabel}</Text>
          <Text style={styles.statLabel}>Spent</Text>
        </View>
        <View style={styles.statCard}>
          <Text
            style={[styles.statValue, { color: cancellationsRemaining <= 2 ? '#F59E0B' : ui.icon }]}
          >
            {cancellationsRemaining}
          </Text>
          <Text style={styles.statLabel}>Cancels Left</Text>
        </View>
      </AnimatedView>

      {/* Cancellation Warning */}
      {cancellationsRemaining <= 2 && (
        <View style={styles.warningCard}>
          <AlertTriangle size={20} color="#F59E0B" />
          <View style={styles.warningContent}>
            <Text style={styles.warningTitle}>Low Cancellations</Text>
            <Text style={styles.warningText}>
              You have {cancellationsRemaining} cancellation
              {cancellationsRemaining !== 1 ? 's' : ''} remaining this period.
            </Text>
          </View>
        </View>
      )}

      {/* Refer a Friend */}
      <Pressable
        style={[styles.expandableCard, styles.expandableCardGold]}
        onPress={() => setShowReferral(!showReferral)}
      >
        <View style={styles.expandableHeader}>
          <View
            style={[
              styles.iconBox,
              { backgroundColor: Colors.gold + '1A', borderColor: Colors.gold + '40' },
            ]}
          >
            <Users size={20} color={Colors.gold} />
          </View>
          <View style={styles.expandableInfo}>
            <Text style={styles.expandableTitle}>Refer a Friend</Text>
            <Text style={styles.expandableSubtitle}>Help friends join The Park</Text>
          </View>
          {showReferral ? (
            <ChevronUp size={20} color={Colors.mutedForeground} />
          ) : (
            <ChevronDown size={20} color={Colors.mutedForeground} />
          )}
        </View>
      </Pressable>

      {showReferral && (
        <View style={styles.expandedContent}>
          <View style={styles.referralCard}>
            <Text style={styles.referralTitle}>Share Membership Application</Text>
            <Text style={styles.referralDescription}>
              Know someone who&apos;d love The Park? Share your referral link so they can apply for
              membership.
            </Text>
            <View style={styles.linkRow}>
              <View style={styles.linkBox}>
                <Text style={styles.linkText} numberOfLines={1}>
                  {referralLink}
                </Text>
              </View>
              <Pressable style={styles.copyButton} onPress={handleCopyReferralLink}>
                {copied ? (
                  <Check size={16} color="#22C55E" />
                ) : (
                  <Copy size={16} color={Colors.foreground} />
                )}
              </Pressable>
            </View>
            <Pressable style={styles.shareButton} onPress={handleShareReferral}>
              <Share2 size={16} color={Colors.primaryForeground} />
              <Text style={styles.shareButtonText}>Share Application Link</Text>
            </Pressable>
          </View>
          <Text style={styles.referralFooter}>
            Friends will apply through the Park website. You&apos;ll be credited when they&apos;re
            approved!
          </Text>
        </View>
      )}

      {/* Active Reservations */}
      <Pressable
        style={styles.expandableCard}
        onPress={() => setShowReservations(!showReservations)}
      >
        <View style={styles.expandableHeader}>
          <View
            style={[
              styles.iconBox,
              { backgroundColor: Colors.primary + '1A', borderColor: Colors.primary + '33' },
            ]}
          >
            <Calendar size={20} color={Colors.primary} />
          </View>
          <View style={styles.expandableInfo}>
            <Text style={styles.expandableTitle}>My Reservations</Text>
            <Text style={styles.expandableSubtitle}>{reservations.length} upcoming</Text>
          </View>
          {showReservations ? (
            <ChevronUp size={20} color={Colors.mutedForeground} />
          ) : (
            <ChevronDown size={20} color={Colors.mutedForeground} />
          )}
        </View>
      </Pressable>

      {showReservations && (
        <View style={styles.expandedContent}>
          {reservations.length === 0 ? (
            <View style={styles.emptyCard}>
              <Text style={styles.emptyText}>No upcoming reservations</Text>
            </View>
          ) : (
            reservations.map((res) => (
              <View key={res.id} style={styles.reservationCard}>
                {cancellingId === res.id ? (
                  <View style={styles.cancelConfirm}>
                    <Text style={styles.cancelTitle}>Cancel this reservation?</Text>
                    <Text style={styles.cancelEvent}>{res.eventTitle}</Text>
                    <Text style={styles.cancelWarning}>
                      {cancellationsRemaining} cancellation{cancellationsRemaining !== 1 ? 's' : ''}{' '}
                      remaining
                    </Text>
                    <View style={styles.cancelButtons}>
                      <Pressable style={styles.keepButton} onPress={() => setCancellingId(null)}>
                        <Text style={styles.keepButtonText}>Keep It</Text>
                      </Pressable>
                      <Pressable
                        style={styles.confirmCancelButton}
                        onPress={() => confirmCancelReservation(res.id)}
                      >
                        <Text style={styles.confirmCancelText}>Yes, Cancel</Text>
                      </Pressable>
                    </View>
                  </View>
                ) : (
                  <>
                    <View style={styles.reservationHeader}>
                      <View style={styles.reservationInfo}>
                        <Text style={styles.reservationTitle}>{res.eventTitle}</Text>
                        <Text style={styles.reservationMeta}>
                          {res.date} at {res.time}
                        </Text>
                        {res.table && (
                          <Text style={styles.reservationMeta}>
                            {res.table} • {res.floor}
                          </Text>
                        )}
                        {res.partySize && (
                          <Text style={styles.partySize}>Party of {res.partySize}</Text>
                        )}
                      </View>
                      <View
                        style={[
                          styles.statusBadge,
                          res.status === 'confirmed' ? styles.confirmedBadge : styles.pendingBadge,
                        ]}
                      >
                        <Text
                          style={[
                            styles.statusText,
                            res.status === 'confirmed' ? styles.confirmedText : styles.pendingText,
                          ]}
                        >
                          {res.status}
                        </Text>
                      </View>
                    </View>
                    <View style={styles.reservationActions}>
                      {res.canModify && (
                        <Pressable style={styles.actionButton}>
                          <Edit3 size={12} color={Colors.foreground} />
                          <Text style={styles.actionButtonText}>Modify</Text>
                        </Pressable>
                      )}
                      {res.canCancel && (
                        <Pressable
                          style={[styles.actionButton, styles.cancelActionButton]}
                          onPress={() => handleCancelReservation(res.id)}
                        >
                          <XIcon size={12} color={Colors.destructive} />
                          <Text style={[styles.actionButtonText, styles.cancelActionText]}>
                            Cancel
                          </Text>
                        </Pressable>
                      )}
                    </View>
                  </>
                )}
              </View>
            ))
          )}
        </View>
      )}

      {/* Purchase History */}
      <Pressable style={styles.expandableCard} onPress={() => setShowHistory(!showHistory)}>
        <View style={styles.expandableHeader}>
          <View style={styles.iconBox}>
            <History size={20} color={ui.icon} />
          </View>
          <View style={styles.expandableInfo}>
            <Text style={styles.expandableTitle}>Purchase History</Text>
            <Text style={styles.expandableSubtitle}>Past experiences & receipts</Text>
          </View>
          {showHistory ? (
            <ChevronUp size={20} color={Colors.mutedForeground} />
          ) : (
            <ChevronDown size={20} color={Colors.mutedForeground} />
          )}
        </View>
      </Pressable>

      {showHistory && (
        <View style={styles.expandedContent}>
          {purchaseHistory.map((item) => {
            const isEvent = item.type !== 'table' && item.type !== 'brunch';
            const amountLabel = isEvent ? 'Free' : item.amount > 0 ? `$${item.amount}` : 'Free';

            return (
              <View key={item.id} style={styles.historyCard}>
                <View style={styles.historyIcon}>
                  {React.createElement(getHistoryIcon(item.type), {
                    size: 20,
                    color: Colors.primary,
                  })}
                </View>
                <View style={styles.historyInfo}>
                  <View style={styles.historyHeader}>
                    <View style={styles.historyTitleWrap}>
                      <Text style={styles.historyTitle} numberOfLines={1}>
                        {item.title}
                      </Text>
                      <Text style={styles.historyDate}>{item.date}</Text>
                    </View>
                    <View style={styles.historyAmount}>
                      <Text
                        style={[
                          styles.historyPrice,
                          item.status === 'refunded' && styles.refundedPrice,
                          isEvent && styles.freePrice,
                        ]}
                      >
                        {amountLabel}
                      </Text>
                      {item.status === 'refunded' && (
                        <Text style={styles.refundedLabel}>Refunded</Text>
                      )}
                    </View>
                  </View>
                  {'bottles' in item && item.bottles && (
                    <Text style={styles.historyMeta}>{item.bottles.join(', ')}</Text>
                  )}
                  {'ticketCount' in item && item.ticketCount && (
                    <Text style={styles.historyMeta}>
                      {item.ticketCount} ticket{item.ticketCount > 1 ? 's' : ''}
                    </Text>
                  )}
                </View>
              </View>
            );
          })}
        </View>
      )}

      {/* Membership Pass */}
      <Pressable
        style={styles.membershipCard}
        onPress={() => navigation.navigate('Membership' as never)}
      >
        <LinearGradient
          colors={ui.cardGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.membershipContent}
        >
          <View style={styles.passIcon}>
            <Text style={styles.passText}>PARK</Text>
          </View>
          <View style={styles.membershipInfo}>
            <Text style={styles.membershipTitle}>Digital membership pass</Text>
            <Text style={styles.membershipSubtitle}>Tap to view perks or add to Wallet</Text>
          </View>
          <ChevronRight size={20} color={Colors.mutedForeground} />
        </LinearGradient>
      </Pressable>

      {/* Menu Items */}
      <View style={styles.menuSection}>
        {menuItems.map((item) => (
          <Pressable key={item.label} style={styles.menuItem}>
            <View style={styles.menuIconBox}>
              <item.icon size={20} color={ui.icon} strokeWidth={1.7} />
            </View>
            <Text style={styles.menuLabel}>{item.label}</Text>
            <ChevronRight size={20} color={Colors.mutedForeground} />
          </Pressable>
        ))}
      </View>

      {/* Sign Out */}
      <Pressable style={styles.signOutButton} onPress={handleSignOut}>
        <LogOut size={20} color={Colors.foreground} />
        <Text style={styles.signOutText}>Sign out</Text>
      </Pressable>
    </ScrollView>
  );
}

// Web app uses: border-border/50 = rgba(51,51,51,0.5), border-border/60 = rgba(51,51,51,0.6)
// glass-card: bg-card/80 backdrop-blur-xl border border-border/50 rounded-2xl shadow-card
const glassCard = {
  backgroundColor: 'rgba(18, 18, 18, 0.8)', // card (#121212) at 80%
  borderWidth: 1,
  borderColor: 'rgba(51, 51, 51, 0.5)', // border at 50%
  borderRadius: 16, // rounded-2xl
  shadowColor: '#000000',
  shadowOffset: { width: 0, height: 8 },
  shadowOpacity: 0.5,
  shadowRadius: 32,
  elevation: 8,
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    paddingHorizontal: 16, // px-4
  },
  header: {
    alignItems: 'center',
    marginBottom: 24, // space-y-6
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: 16, // mb-4
  },
  avatarGlow: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: 96,
    height: 96,
    borderRadius: 48,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 20,
    elevation: 10,
  },
  avatar: {
    width: 96, // w-24 h-24
    height: 96,
    borderRadius: 48,
    borderWidth: 2,
  },
  tierBadge: {
    position: 'absolute',
    bottom: -8, // -bottom-2
    alignSelf: 'center',
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  tierBadgeInner: {
    paddingHorizontal: 12, // px-3
    paddingVertical: 4, // py-1
    borderRadius: 9999, // rounded-full
    backgroundColor: 'rgba(0, 0, 0, 0.95)', // darker bg for better contrast
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)', // border-white/12
  },
  tierText: {
    fontSize: 11, // text-[11px]
    fontWeight: '600', // font-semibold
    letterSpacing: 0.5, // tracking-wide
  },
  tierGradient: {
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  userName: {
    fontFamily: 'PlayfairDisplay_700Bold',
    fontSize: 24, // text-2xl
    lineHeight: 32,
    fontWeight: '700', // font-bold
    color: Colors.foreground,
  },
  memberSince: {
    fontSize: 14, // text-sm
    lineHeight: 20,
    color: Colors.mutedForeground, // text-muted-foreground
  },
  editButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4, // gap-1
    marginTop: 8, // mt-2
  },
  editButtonText: {
    fontSize: 12, // text-xs
    color: Colors.primary, // text-primary
  },
  editSection: {
    ...glassCard,
    borderColor: 'rgba(51, 51, 51, 0.6)', // border-border/60
    padding: 16, // p-4
    marginBottom: 24, // space-y-6
  },
  editSectionTitle: {
    fontSize: 14, // text-sm
    fontWeight: '600', // font-semibold
    color: Colors.foreground,
    marginBottom: 16, // space-y-4
  },
  fieldContainer: {
    marginBottom: 16, // space-y-4
  },
  fieldLabel: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6, // gap-1.5
    marginBottom: 6, // space-y-1.5
  },
  fieldLabelText: {
    fontSize: 12, // text-xs
    color: Colors.mutedForeground,
  },
  emailRow: {
    flexDirection: 'row',
    gap: 8, // gap-2
  },
  input: {
    flex: 1,
    height: 40, // h-10
    borderRadius: 12, // rounded-xl
    backgroundColor: Colors.input, // bg-input
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: 12, // px-3
    color: Colors.foreground,
    fontSize: 14,
  },
  saveButton: {
    height: 40, // h-10
    paddingHorizontal: 16,
    borderRadius: 12, // rounded-xl
    backgroundColor: Colors.secondary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  savedButton: {
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: 'transparent',
  },
  saveButtonText: {
    fontSize: 14,
    color: Colors.foreground,
  },
  readOnlyField: {
    height: 40, // h-10
    borderRadius: 12, // rounded-xl
    backgroundColor: 'rgba(38, 38, 38, 0.2)', // bg-muted/20
    borderWidth: 1,
    borderColor: 'rgba(51, 51, 51, 0.6)', // border-border/60
    paddingHorizontal: 12, // px-3
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  readOnlyValue: {
    fontSize: 14, // text-sm
    color: Colors.foreground,
  },
  readOnlyHint: {
    fontSize: 10, // text-[10px]
    color: Colors.mutedForeground,
  },
  conciergeSection: {
    borderTopWidth: 1,
    borderTopColor: 'rgba(51, 51, 51, 0.4)', // border-border/40
    paddingTop: 8, // pt-2
    marginTop: 8,
  },
  conciergeHint: {
    fontSize: 12, // text-xs
    color: Colors.mutedForeground,
    marginBottom: 12, // mb-3
  },
  conciergeButton: {
    height: 40, // h-10
    borderRadius: 12, // rounded-xl
    borderWidth: 1,
    borderColor: Colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8, // mr-2
  },
  conciergeButtonText: {
    fontSize: 14,
    color: Colors.foreground,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 8, // gap-2
    marginBottom: 24, // space-y-6
  },
  statCard: {
    flex: 1,
    ...glassCard,
    padding: 12, // p-3
    alignItems: 'center',
  },
  statValue: {
    fontSize: 24, // text-2xl
    fontWeight: '700', // font-bold
  },
  statLabel: {
    fontSize: 10, // text-[10px]
    color: Colors.mutedForeground,
    marginTop: 4, // mt-1
  },
  warningCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12, // gap-3
    backgroundColor: 'rgba(245, 158, 11, 0.1)', // bg-amber-500/10
    borderWidth: 1,
    borderColor: 'rgba(245, 158, 11, 0.2)', // border-amber-500/20
    borderRadius: 12, // rounded-xl
    padding: 12, // p-3
    marginBottom: 24,
  },
  warningContent: {
    flex: 1,
  },
  warningTitle: {
    fontSize: 14, // text-sm
    fontWeight: '500', // font-medium
    color: '#F59E0B', // text-amber-500
  },
  warningText: {
    fontSize: 12, // text-xs
    color: Colors.mutedForeground,
  },
  expandableCard: {
    ...glassCard,
    padding: 16, // p-4
    marginBottom: 24, // space-y-6
  },
  expandableCardGold: {
    borderColor: 'rgba(212, 175, 55, 0.2)', // border-gold/20
  },
  expandableHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconBox: {
    width: 40, // w-10 h-10
    height: 40,
    borderRadius: 12, // rounded-xl
    borderWidth: 1,
    borderColor: 'rgba(51, 51, 51, 0.7)', // border-border/70
    backgroundColor: 'rgba(38, 38, 38, 0.2)', // bg-muted/20
    justifyContent: 'center',
    alignItems: 'center',
  },
  expandableInfo: {
    flex: 1,
    marginLeft: 12, // gap-3
  },
  expandableTitle: {
    ...Typography.heading.h5,
  },
  expandableSubtitle: {
    fontSize: 12, // text-xs
    color: Colors.mutedForeground,
  },
  expandedContent: {
    gap: 8,
  },
  referralCard: {
    ...glassCard,
    borderColor: 'rgba(51, 51, 51, 0.6)', // border-border/60
    borderRadius: 12, // rounded-xl
    padding: 16, // p-4
  },
  referralTitle: {
    fontSize: 14, // text-sm
    fontWeight: '500', // font-medium
    color: Colors.foreground,
    marginBottom: 8, // mb-2
  },
  referralDescription: {
    fontSize: 12, // text-xs
    color: Colors.mutedForeground,
    marginBottom: 12, // mb-3
  },
  linkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8, // gap-2
    marginBottom: 12, // mb-3
  },
  linkBox: {
    flex: 1,
    height: 40, // h-10
    borderRadius: 12, // rounded-xl
    backgroundColor: 'rgba(38, 38, 38, 0.3)', // bg-muted/30
    borderWidth: 1,
    borderColor: 'rgba(51, 51, 51, 0.6)', // border-border/60
    paddingHorizontal: 12, // px-3
    justifyContent: 'center',
    overflow: 'hidden',
  },
  linkText: {
    fontSize: 12, // text-xs
    color: Colors.mutedForeground,
  },
  copyButton: {
    width: 40, // h-10 w-10
    height: 40,
    borderRadius: 12, // rounded-xl
    borderWidth: 1,
    borderColor: Colors.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  shareButton: {
    height: 44, // h-11
    borderRadius: 12, // rounded-xl
    backgroundColor: Colors.gold,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8, // mr-2
  },
  shareButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.primaryForeground,
  },
  referralFooter: {
    fontSize: 12, // text-xs
    color: Colors.mutedForeground,
    textAlign: 'center',
    marginTop: 4,
    marginBottom: 24,
  },
  emptyCard: {
    ...glassCard,
    borderRadius: 12, // rounded-xl
    padding: 16, // p-4
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 14, // text-sm
    color: Colors.mutedForeground,
  },
  reservationCard: {
    ...glassCard,
    borderColor: 'rgba(51, 51, 51, 0.6)', // border-border/60
    borderRadius: 12, // rounded-xl
    padding: 12, // p-3
  },
  reservationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8, // mb-2
  },
  reservationInfo: {
    flex: 1,
  },
  reservationTitle: {
    fontSize: 14, // text-sm
    fontWeight: '500', // font-medium
    color: Colors.foreground,
  },
  reservationMeta: {
    fontSize: 12, // text-xs
    color: Colors.mutedForeground,
  },
  partySize: {
    fontSize: 12, // text-xs
    color: Colors.primary, // text-primary
    marginTop: 4, // mt-1
  },
  statusBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8, // px-2
    paddingVertical: 2, // py-0.5
    borderRadius: 9999, // rounded-full
  },
  confirmedBadge: {
    backgroundColor: 'rgba(34, 197, 94, 0.15)', // bg-green-500/15
    borderWidth: 1,
    borderColor: 'rgba(34, 197, 94, 0.25)', // border-green-500/25
  },
  pendingBadge: {
    backgroundColor: 'rgba(212, 175, 55, 0.15)', // bg-gold/15
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.25)', // border-gold/25
  },
  statusText: {
    fontSize: 10, // text-[10px]
    fontWeight: '600', // font-semibold
  },
  confirmedText: {
    color: '#22C55E', // text-green-500
  },
  pendingText: {
    color: Colors.gold, // text-gold
  },
  reservationActions: {
    flexDirection: 'row',
    gap: 8, // gap-2
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4, // mr-1
    height: 32, // h-8
    paddingHorizontal: 12,
    borderRadius: 8, // rounded-lg
    borderWidth: 1,
    borderColor: Colors.border,
  },
  cancelActionButton: {
    borderColor: 'rgba(239, 68, 68, 0.3)', // border-destructive/30
  },
  actionButtonText: {
    fontSize: 12, // text-xs
    color: Colors.foreground,
  },
  cancelActionText: {
    color: Colors.destructive, // text-destructive
  },
  cancelConfirm: {
    alignItems: 'center',
    gap: 12, // space-y-3
  },
  cancelTitle: {
    fontSize: 14, // text-sm
    fontWeight: '500', // font-medium
    color: Colors.foreground,
  },
  cancelEvent: {
    fontSize: 12, // text-xs
    color: Colors.mutedForeground,
  },
  cancelWarning: {
    fontSize: 12, // text-xs
    color: '#F59E0B', // text-amber-500
  },
  cancelButtons: {
    flexDirection: 'row',
    gap: 8, // gap-2
    width: '100%',
  },
  keepButton: {
    flex: 1,
    height: 36, // h-9
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  keepButtonText: {
    fontSize: 12, // text-xs
    color: Colors.foreground,
  },
  confirmCancelButton: {
    flex: 1,
    height: 36, // h-9
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(239, 68, 68, 0.3)', // border-destructive/30
    justifyContent: 'center',
    alignItems: 'center',
  },
  confirmCancelText: {
    fontSize: 12, // text-xs
    color: Colors.destructive, // text-destructive
  },
  historyCard: {
    ...glassCard,
    borderColor: 'rgba(51, 51, 51, 0.6)', // border-border/60
    borderRadius: 12, // rounded-xl
    padding: 12, // p-3
    flexDirection: 'row',
  },
  historyIcon: {
    width: 40, // w-10 h-10
    height: 40,
    borderRadius: 12, // rounded-xl
    backgroundColor: 'rgba(38, 38, 38, 0.3)', // bg-muted/30
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12, // gap-3
  },
  historyInfo: {
    flex: 1,
  },
  historyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 8, // gap-2
  },
  historyTitleWrap: {
    flex: 1,
  },
  historyTitle: {
    fontSize: 14, // text-sm
    fontWeight: '500', // font-medium
    color: Colors.foreground,
  },
  historyDate: {
    fontSize: 12, // text-xs
    color: Colors.mutedForeground,
  },
  historyAmount: {
    alignItems: 'flex-end',
  },
  historyPrice: {
    fontSize: 14, // text-sm
    fontWeight: '600', // font-semibold
    color: Colors.primary, // text-primary
  },
  refundedPrice: {
    color: Colors.mutedForeground, // text-muted-foreground
    textDecorationLine: 'line-through', // line-through
  },
  freePrice: {
    color: Colors.mutedForeground, // text-muted-foreground
  },
  refundedLabel: {
    fontSize: 10, // text-[10px]
    color: Colors.gold, // text-gold
  },
  historyMeta: {
    fontSize: 12, // text-xs
    color: Colors.mutedForeground,
    marginTop: 4, // mt-1
  },
  membershipCard: {
    borderRadius: 24, // rounded-3xl
    borderWidth: 1,
    borderColor: 'rgba(51, 51, 51, 0.6)', // border-border/60
    backgroundColor: 'rgba(18, 18, 18, 0.4)', // bg-card/40
    marginVertical: 24, // space-y-6
    overflow: 'hidden',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 18 },
    shadowOpacity: 0.25,
    shadowRadius: 55, // shadow-[0_18px_55px_rgba(0,0,0,0.25)]
    elevation: 10,
  },
  membershipContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16, // p-4
    gap: 16, // gap-4
    borderRadius: 24, // match parent
  },
  passIcon: {
    width: 74, // w-[74px]
    height: 46, // h-[46px]
    borderRadius: 16, // rounded-2xl
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)', // border-white/12
    backgroundColor: 'rgba(0, 0, 0, 0.3)', // bg-black/30
    justifyContent: 'center',
    alignItems: 'center',
  },
  passText: {
    fontSize: 11, // text-[11px]
    fontWeight: '600', // font-semibold
    letterSpacing: 5, // tracking-[0.32em] ≈ 5px
    color: 'rgba(255, 255, 255, 0.8)', // text-white/80
  },
  membershipInfo: {
    flex: 1,
  },
  membershipTitle: {
    ...Typography.heading.h5,
    fontSize: 14,
  },
  membershipSubtitle: {
    fontSize: 12, // text-xs
    color: Colors.mutedForeground,
  },
  menuSection: {
    gap: 8, // space-y-2
  },
  menuItem: {
    ...glassCard,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16, // p-4
    gap: 16, // gap-4
  },
  menuIconBox: {
    width: 40, // w-10 h-10
    height: 40,
    borderRadius: 12, // rounded-xl
    borderWidth: 1,
    borderColor: 'rgba(51, 51, 51, 0.7)', // border-border/70
    backgroundColor: 'rgba(38, 38, 38, 0.2)', // bg-muted/20
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuLabel: {
    flex: 1,
    fontSize: 14,
    fontWeight: '500', // font-medium
    color: Colors.foreground,
  },
  signOutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    height: 56, // h-14
    borderRadius: 16, // rounded-2xl
    borderWidth: 1,
    borderColor: Colors.border,
    marginTop: 24,
    marginBottom: 32,
  },
  signOutText: {
    fontSize: 16, // text-base
    fontWeight: '600', // font-semibold
    color: Colors.foreground,
  },
});
