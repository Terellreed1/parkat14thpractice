import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Modal,
  Dimensions,
  Platform,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import * as Linking from 'expo-linking';
import { useBottomNavHeight } from '../../hooks/use-bottom-nav-height';
import {
  partnerRestaurants,
  partnerHotels,
  nearbyExperiences,
  galleryPhotos,
  exploreArticles,
  memberDiscounts,
} from '../../data/mockData';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '../../../constants/theme';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export default function ExploreScreen() {
  const insets = useSafeAreaInsets();
  const bottomNavHeight = useBottomNavHeight();
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);
  const [showGallery, setShowGallery] = useState(false);
  const [activeTab, setActiveTab] = useState<'discover' | 'discounts'>('discover');

  const handleOpenArticle = async (url: string) => {
    if (url && url !== '#') {
      const canOpen = await Linking.canOpenURL(url);
      if (canOpen) {
        await Linking.openURL(url);
      }
    }
  };

  const handleDownloadPhoto = () => {
    // TODO: Implement photo download functionality
    // This would require expo-file-system and expo-media-library
    console.log('Download photo:', selectedPhoto);
  };

  const handleSharePhoto = () => {
    // TODO: Implement photo sharing functionality
    // This would require expo-sharing
    console.log('Share photo:', selectedPhoto);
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
          <Text style={styles.title}>Explore</Text>
          <Text style={styles.subtitle}>Discover The Park network</Text>
        </Animated.View>

        {/* Tab Switcher */}
        <View style={styles.tabContainer}>
          <Pressable
            onPress={() => setActiveTab('discover')}
            style={({ pressed }) => [
              styles.tabButton,
              activeTab === 'discover' && styles.tabButtonActive,
              pressed && styles.tabButtonPressed,
            ]}
          >
            <Text
              style={[styles.tabButtonText, activeTab === 'discover' && styles.tabButtonTextActive]}
            >
              Discover
            </Text>
          </Pressable>
          <Pressable
            onPress={() => setActiveTab('discounts')}
            style={({ pressed }) => [
              styles.tabButton,
              activeTab === 'discounts' && styles.tabButtonActive,
              pressed && styles.tabButtonPressed,
            ]}
          >
            <Ionicons
              name="gift"
              size={16}
              color={activeTab === 'discounts' ? Colors.foreground : Colors.mutedForeground}
              style={styles.tabIcon}
            />
            <Text
              style={[
                styles.tabButtonText,
                activeTab === 'discounts' && styles.tabButtonTextActive,
              ]}
            >
              Member Perks
            </Text>
          </Pressable>
        </View>

        {activeTab === 'discover' ? (
          <>
            {/* Articles & News */}
            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Hospitality News</Text>
                <Pressable onPress={() => {}}>
                  <View style={styles.moreButton}>
                    <Ionicons name="newspaper-outline" size={16} color={Colors.primary} />
                    <Text style={styles.moreButtonText}>More</Text>
                  </View>
                </Pressable>
              </View>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.horizontalScrollContent}
                style={styles.horizontalScroll}
              >
                {exploreArticles.map((article, index) => (
                  <AnimatedPressable
                    key={article.id}
                    entering={FadeIn.duration(300).delay(index * 100)}
                    onPress={() => handleOpenArticle(article.url)}
                    style={styles.articleCard}
                  >
                    <View style={styles.articleImageContainer}>
                      <Image
                        source={{ uri: article.image }}
                        style={styles.articleImage}
                        contentFit="cover"
                      />
                      <View style={styles.articleBadge}>
                        <Text style={styles.articleBadgeText}>{article.category}</Text>
                      </View>
                    </View>
                    <View style={styles.articleContent}>
                      <Text style={styles.articleTitle} numberOfLines={2}>
                        {article.title}
                      </Text>
                      <View style={styles.articleFooter}>
                        <Text style={styles.articleSource}>{article.source}</Text>
                        <Ionicons name="open-outline" size={12} color={Colors.mutedForeground} />
                      </View>
                    </View>
                  </AnimatedPressable>
                ))}
              </ScrollView>
            </View>

            {/* Partner Restaurants */}
            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Partner Restaurants</Text>
                <Pressable onPress={() => {}}>
                  <Text style={styles.viewAllText}>View all</Text>
                </Pressable>
              </View>
              <View style={styles.restaurantsList}>
                {partnerRestaurants.map((restaurant, index) => (
                  <AnimatedPressable
                    key={restaurant.id}
                    entering={FadeIn.duration(300).delay(index * 50)}
                    onPress={() => {}}
                    style={styles.restaurantCard}
                  >
                    <Image
                      source={{ uri: restaurant.image }}
                      style={styles.restaurantImage}
                      contentFit="cover"
                    />
                    <View style={styles.restaurantContent}>
                      <Text style={styles.restaurantName}>{restaurant.name}</Text>
                      <Text style={styles.restaurantCuisine}>{restaurant.cuisine}</Text>
                      <View style={styles.restaurantMeta}>
                        <Ionicons
                          name="location-outline"
                          size={12}
                          color={Colors.mutedForeground}
                        />
                        <Text style={styles.restaurantMetaText}>{restaurant.distance}</Text>
                        <Text style={styles.restaurantMetaText}>·</Text>
                        <Text style={styles.restaurantMetaText}>{restaurant.priceRange}</Text>
                      </View>
                      {restaurant.discount && (
                        <View style={styles.discountBadge}>
                          <Ionicons name="pricetag" size={12} color={Colors.gold} />
                          <Text style={styles.discountBadgeText}>{restaurant.discount}</Text>
                        </View>
                      )}
                    </View>
                    <Ionicons name="chevron-forward" size={20} color={Colors.mutedForeground} />
                  </AnimatedPressable>
                ))}
              </View>
            </View>

            {/* Partner Hotels */}
            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Partner Hotels</Text>
                <Pressable onPress={() => {}}>
                  <Text style={styles.viewAllText}>View all</Text>
                </Pressable>
              </View>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.horizontalScrollContent}
                style={styles.horizontalScroll}
              >
                {partnerHotels.map((hotel, index) => (
                  <AnimatedPressable
                    key={hotel.id}
                    entering={FadeIn.duration(300).delay(index * 100)}
                    onPress={() => {}}
                    style={styles.hotelCard}
                  >
                    <Image
                      source={{ uri: hotel.image }}
                      style={styles.hotelImage}
                      contentFit="cover"
                    />
                    <View style={styles.hotelContent}>
                      <Text style={styles.hotelName} numberOfLines={1}>
                        {hotel.name}
                      </Text>
                      <View style={styles.hotelStars}>
                        {[...Array(hotel.stars)].map((_, i) => (
                          <Ionicons key={i} name="star" size={12} color={Colors.primary} />
                        ))}
                      </View>
                      <Text style={styles.hotelDistance}>{hotel.distance}</Text>
                      {hotel.discount && (
                        <View style={styles.discountBadge}>
                          <Ionicons name="pricetag" size={12} color={Colors.gold} />
                          <Text style={styles.discountBadgeText}>{hotel.discount}</Text>
                        </View>
                      )}
                    </View>
                  </AnimatedPressable>
                ))}
              </ScrollView>
            </View>

            {/* Nearby Experiences */}
            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Nearby Experiences</Text>
                <Pressable onPress={() => {}}>
                  <Text style={styles.viewAllText}>View all</Text>
                </Pressable>
              </View>
              <View style={styles.experiencesGrid}>
                {nearbyExperiences.map((experience, index) => (
                  <AnimatedPressable
                    key={experience.id}
                    entering={FadeIn.duration(300).delay(index * 100)}
                    onPress={() => {}}
                    style={styles.experienceCard}
                  >
                    <Image
                      source={{ uri: experience.image }}
                      style={styles.experienceImage}
                      contentFit="cover"
                    />
                    <View style={styles.experienceContent}>
                      <Text style={styles.experienceName}>{experience.name}</Text>
                      <Text style={styles.experienceType}>{experience.type}</Text>
                    </View>
                  </AnimatedPressable>
                ))}
              </View>
            </View>

            {/* Gallery Section */}
            <View style={styles.section}>
              <Pressable
                onPress={() => setShowGallery(!showGallery)}
                style={({ pressed }) => [
                  styles.galleryToggle,
                  pressed && styles.galleryTogglePressed,
                ]}
              >
                <View style={styles.galleryToggleContent}>
                  <View style={styles.galleryIconContainer}>
                    <Ionicons name="images" size={24} color={Colors.primary} />
                  </View>
                  <View style={styles.galleryToggleText}>
                    <Text style={styles.galleryTitle}>Gallery</Text>
                    <Text style={styles.gallerySubtitle}>Moments from The Park</Text>
                  </View>
                </View>
                <Ionicons
                  name="chevron-forward"
                  size={20}
                  color={Colors.mutedForeground}
                  style={[styles.galleryChevron, showGallery && styles.galleryChevronRotated]}
                />
              </Pressable>

              {showGallery && (
                <Animated.View
                  entering={FadeIn.duration(300)}
                  exiting={FadeOut.duration(200)}
                  style={styles.galleryGrid}
                >
                  {galleryPhotos.slice(0, 6).map((photo, index) => (
                    <AnimatedPressable
                      key={photo.id}
                      entering={FadeIn.duration(300).delay(index * 50)}
                      onPress={() => setSelectedPhoto(photo.url)}
                      style={styles.galleryPhoto}
                    >
                      <Image
                        source={{ uri: photo.url }}
                        style={styles.galleryPhotoImage}
                        contentFit="cover"
                      />
                    </AnimatedPressable>
                  ))}
                </Animated.View>
              )}
            </View>
          </>
        ) : (
          /* Member Discounts Tab */
          <View style={styles.discountsSection}>
            <View style={styles.memberExclusiveCard}>
              <View style={styles.memberExclusiveHeader}>
                <View style={styles.memberExclusiveIcon}>
                  <Ionicons name="gift" size={20} color={Colors.gold} />
                </View>
                <View>
                  <Text style={styles.memberExclusiveTitle}>Member Exclusive</Text>
                  <Text style={styles.memberExclusiveSubtitle}>
                    Special discounts for Park members
                  </Text>
                </View>
              </View>
              <Text style={styles.memberExclusiveDescription}>
                Show your digital membership card to redeem offers at partner locations.
              </Text>
            </View>

            {memberDiscounts.map((discount, index) => (
              <Animated.View
                key={discount.id}
                entering={FadeIn.duration(300).delay(index * 50)}
                style={styles.discountCard}
              >
                <View style={styles.discountHeader}>
                  <View>
                    <Text style={styles.discountPartner}>{discount.partner}</Text>
                    <Text style={styles.discountAmount}>{discount.discount}</Text>
                  </View>
                  <View style={styles.activeBadge}>
                    <Text style={styles.activeBadgeText}>ACTIVE</Text>
                  </View>
                </View>
                <Text style={styles.discountDescription}>{discount.description}</Text>
                <View style={styles.discountFooter}>
                  <View style={styles.discountCodeContainer}>
                    <Text style={styles.discountCodeLabel}>Code:</Text>
                    <View style={styles.discountCode}>
                      <Text style={styles.discountCodeText}>{discount.code}</Text>
                    </View>
                  </View>
                  <Text style={styles.discountValidUntil}>Valid until {discount.validUntil}</Text>
                </View>
              </Animated.View>
            ))}
          </View>
        )}
      </ScrollView>

      {/* Lightbox Modal */}
      <Modal
        visible={!!selectedPhoto}
        transparent
        animationType="fade"
        onRequestClose={() => setSelectedPhoto(null)}
      >
        <Animated.View
          entering={FadeIn.duration(200)}
          exiting={FadeOut.duration(200)}
          style={styles.lightboxOverlay}
        >
          <View style={styles.lightboxHeader}>
            <Pressable
              onPress={() => setSelectedPhoto(null)}
              style={({ pressed }) => [
                styles.lightboxButton,
                pressed && styles.lightboxButtonPressed,
              ]}
            >
              <Ionicons name="close" size={24} color={Colors.foreground} />
            </Pressable>
            <View style={styles.lightboxActions}>
              <Pressable
                onPress={handleDownloadPhoto}
                style={({ pressed }) => [
                  styles.lightboxButton,
                  pressed && styles.lightboxButtonPressed,
                ]}
              >
                <Ionicons name="download-outline" size={24} color={Colors.foreground} />
              </Pressable>
              <Pressable
                onPress={handleSharePhoto}
                style={({ pressed }) => [
                  styles.lightboxButton,
                  pressed && styles.lightboxButtonPressed,
                ]}
              >
                <Ionicons name="share-outline" size={24} color={Colors.foreground} />
              </Pressable>
            </View>
          </View>
          <View style={styles.lightboxContent}>
            {selectedPhoto && (
              <Animated.View entering={FadeIn.duration(300)}>
                <Image
                  source={{ uri: selectedPhoto }}
                  style={styles.lightboxImage}
                  contentFit="contain"
                />
              </Animated.View>
            )}
          </View>
        </Animated.View>
      </Modal>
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
  tabContainer: {
    flexDirection: 'row',
    gap: Spacing.sm,
    padding: 4,
    borderRadius: BorderRadius.default,
    backgroundColor: Colors.muted + '33',
    borderWidth: 1,
    borderColor: Colors.border + '99',
  },
  tabButton: {
    flex: 1,
    height: 40,
    borderRadius: BorderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    gap: Spacing.md,
  },
  tabButtonActive: {
    backgroundColor: Colors.card,
    ...Shadows.card,
  },
  tabButtonPressed: {
    opacity: 0.7,
  },
  tabButtonText: {
    ...Typography.body.md,
    fontWeight: '600',
    color: Colors.mutedForeground,
  },
  tabButtonTextActive: {
    color: Colors.foreground,
  },
  tabIcon: {
    marginRight: -4,
  },
  section: {
    marginBottom: Spacing.md,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  sectionTitle: {
    ...Typography.heading.h3,
    color: Colors.foreground,
  },
  moreButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  moreButtonText: {
    ...Typography.body.sm,
    color: Colors.primary,
  },
  viewAllText: {
    ...Typography.body.md,
    color: Colors.primary,
  },
  horizontalScroll: {
    marginHorizontal: -Spacing.md,
    paddingHorizontal: Spacing.md,
  },
  horizontalScrollContent: {
    paddingRight: Spacing.md,
    gap: Spacing.md,
  },
  articleCard: {
    width: 256,
    borderRadius: BorderRadius.default,
    overflow: 'hidden',
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.border,
    marginRight: Spacing.md,
  },
  articleImageContainer: {
    width: '100%',
    height: 128,
    position: 'relative',
  },
  articleImage: {
    width: '100%',
    height: '100%',
  },
  articleBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    borderRadius: BorderRadius.full,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  articleBadgeText: {
    fontSize: 10,
    fontWeight: '600',
    color: Colors.foreground,
  },
  articleContent: {
    padding: 12,
  },
  articleTitle: {
    ...Typography.heading.h4,
    color: Colors.foreground,
    marginBottom: 8,
  },
  articleFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  articleSource: {
    ...Typography.body.md,
    color: Colors.mutedForeground,
  },
  restaurantsList: {
    gap: 12,
  },
  restaurantCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    padding: 12,
    borderRadius: BorderRadius.default,
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  restaurantImage: {
    width: 64,
    height: 64,
    borderRadius: BorderRadius.xl,
  },
  restaurantContent: {
    flex: 1,
    minWidth: 0,
  },
  restaurantName: {
    ...Typography.heading.h5,
    color: Colors.foreground,
    marginBottom: 4,
  },
  restaurantCuisine: {
    ...Typography.body.md,
    color: Colors.mutedForeground,
    marginBottom: 4,
  },
  restaurantMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 4,
  },
  restaurantMetaText: {
    ...Typography.body.md,
    color: Colors.mutedForeground,
  },
  discountBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 8,
    alignSelf: 'flex-start',
    backgroundColor: Colors.gold + '1A',
    borderWidth: 1,
    borderColor: Colors.gold + '40',
    borderRadius: BorderRadius.full,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  discountBadgeText: {
    fontSize: 10,
    fontWeight: '600',
    color: Colors.gold,
  },
  hotelCard: {
    width: 176,
    borderRadius: BorderRadius.default,
    overflow: 'hidden',
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.border,
    marginRight: Spacing.md,
  },
  hotelImage: {
    width: '100%',
    height: 112,
  },
  hotelContent: {
    padding: 12,
  },
  hotelName: {
    ...Typography.heading.h5,
    color: Colors.foreground,
    marginBottom: 4,
  },
  hotelStars: {
    flexDirection: 'row',
    gap: 2,
    marginBottom: 4,
  },
  hotelDistance: {
    ...Typography.body.md,
    color: Colors.mutedForeground,
    marginTop: 4,
  },
  experiencesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  experienceCard: {
    width: (SCREEN_WIDTH - Spacing.md * 2 - 12) / 2,
    borderRadius: BorderRadius.default,
    overflow: 'hidden',
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  experienceImage: {
    width: '100%',
    height: 96,
  },
  experienceContent: {
    padding: 12,
  },
  experienceName: {
    ...Typography.heading.h5,
    fontWeight: '600',
    color: Colors.foreground,
    marginBottom: 4,
  },
  experienceType: {
    ...Typography.body.sm,
    color: Colors.mutedForeground,
  },
  galleryToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: Spacing.md,
    borderRadius: BorderRadius.default,
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  galleryTogglePressed: {
    opacity: 0.7,
  },
  galleryToggleContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  galleryIconContainer: {
    width: 48,
    height: 48,
    borderRadius: BorderRadius.xl,
    backgroundColor: Colors.primary + '1A',
    borderWidth: 1,
    borderColor: Colors.primary + '33',
    justifyContent: 'center',
    alignItems: 'center',
  },
  galleryToggleText: {
    alignItems: 'flex-start',
  },
  galleryTitle: {
    ...Typography.heading.h4,
    color: Colors.foreground,
    marginBottom: 2,
  },
  gallerySubtitle: {
    ...Typography.body.md,
    color: Colors.mutedForeground,
  },
  galleryChevron: {
    transform: [{ rotate: '0deg' }],
  },
  galleryChevronRotated: {
    transform: [{ rotate: '90deg' }],
  },
  galleryGrid: {
    marginTop: Spacing.md,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  galleryPhoto: {
    width: (SCREEN_WIDTH - Spacing.md * 2 - 16) / 3,
    aspectRatio: 1,
    borderRadius: BorderRadius.xl,
    overflow: 'hidden',
  },
  galleryPhotoImage: {
    width: '100%',
    height: '100%',
  },
  discountsSection: {
    gap: Spacing.md,
  },
  memberExclusiveCard: {
    borderRadius: BorderRadius.default,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.gold + '40',
    backgroundColor: Colors.gold + '0D',
  },
  memberExclusiveHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
  },
  memberExclusiveIcon: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.xl,
    backgroundColor: Colors.gold + '26',
    borderWidth: 1,
    borderColor: Colors.gold + '40',
    justifyContent: 'center',
    alignItems: 'center',
  },
  memberExclusiveTitle: {
    ...Typography.heading.h4,
    color: Colors.foreground,
    marginBottom: 2,
  },
  memberExclusiveSubtitle: {
    ...Typography.body.md,
    color: Colors.mutedForeground,
  },
  memberExclusiveDescription: {
    ...Typography.body.md,
    color: Colors.mutedForeground,
  },
  discountCard: {
    borderRadius: BorderRadius.default,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.border + '99',
    backgroundColor: Colors.card,
  },
  discountHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  discountPartner: {
    ...Typography.heading.h5,
    fontWeight: '600',
    color: Colors.foreground,
    marginBottom: 4,
  },
  discountAmount: {
    ...Typography.body.xl,
    fontWeight: '700',
    color: Colors.primary,
  },
  activeBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.primary + '1A',
    borderWidth: 1,
    borderColor: Colors.primary + '40',
  },
  activeBadgeText: {
    ...Typography.body.sm,
    fontWeight: '600',
    color: Colors.primary,
  },
  discountDescription: {
    ...Typography.body.md,
    color: Colors.mutedForeground,
    marginBottom: 12,
  },
  discountFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  discountCodeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  discountCodeLabel: {
    ...Typography.body.md,
    color: Colors.mutedForeground,
  },
  discountCode: {
    backgroundColor: Colors.gold + '1A',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: BorderRadius.sm,
  },
  discountCodeText: {
    ...Typography.body.sm,
    fontWeight: '600',
    fontFamily: Platform.select({ ios: 'Menlo', android: 'monospace' }),
    color: Colors.gold,
  },
  discountValidUntil: {
    ...Typography.body.md,
    color: Colors.mutedForeground,
  },
  lightboxOverlay: {
    flex: 1,
    backgroundColor: Colors.background + 'F0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  lightboxHeader: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: Spacing.md,
    zIndex: 10,
  },
  lightboxButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.card,
    justifyContent: 'center',
    alignItems: 'center',
  },
  lightboxButtonPressed: {
    opacity: 0.7,
  },
  lightboxActions: {
    flexDirection: 'row',
    gap: 8,
  },
  lightboxContent: {
    flex: 1,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing.md,
  },
  lightboxImage: {
    width: '100%',
    maxWidth: SCREEN_WIDTH,
    height: '80%',
    maxHeight: 600,
    borderRadius: BorderRadius.xl,
  },
});
