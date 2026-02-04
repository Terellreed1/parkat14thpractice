import { useSafeAreaInsets } from 'react-native-safe-area-context';

/**
 * Calculates the height of the bottom navigation bar
 * This includes the nav content height + safe area insets
 */
export function useBottomNavHeight(): number {
  const insets = useSafeAreaInsets();

  // Bottom nav height calculation:
  // - paddingTop: 8
  // - icon: 22
  // - icon marginBottom: 4
  // - label: ~14 (estimated)
  // - label marginTop: 4
  // - navButton paddingVertical: 8 (top + bottom = 16)
  // - paddingBottom: insets.bottom + 10
  const navContentHeight = 8 + 22 + 4 + 14 + 4 + 16; // ~68px
  const totalHeight = navContentHeight + insets.bottom + 10;

  return totalHeight;
}
