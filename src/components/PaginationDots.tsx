import React from 'react';
import { View, StyleSheet } from 'react-native';
import Animated, {
  useAnimatedStyle,
  interpolate,
  Extrapolation,
  SharedValue,
} from 'react-native-reanimated';

interface PaginationDotsProps {
  pages: number;
  scrollOffset: SharedValue<number>;
  pageWidth: number;
}

// Individual dot component to properly use hooks
function Dot({
  index,
  scrollOffset,
  pageWidth,
}: {
  index: number;
  scrollOffset: SharedValue<number>;
  pageWidth: number;
}) {
  const animatedStyle = useAnimatedStyle(() => {
    const inputRange = [(index - 1) * pageWidth, index * pageWidth, (index + 1) * pageWidth];

    const opacity = interpolate(scrollOffset.value, inputRange, [0.3, 1, 0.3], Extrapolation.CLAMP);

    const scale = interpolate(scrollOffset.value, inputRange, [0.8, 1, 0.8], Extrapolation.CLAMP);

    return {
      opacity,
      transform: [{ scale }],
    };
  });

  return <Animated.View style={[styles.dot, animatedStyle]} />;
}

export default function PaginationDots({ pages, scrollOffset, pageWidth }: PaginationDotsProps) {
  return (
    <View style={styles.container}>
      {Array.from({ length: pages }).map((_, index) => (
        <Dot key={index} index={index} scrollOffset={scrollOffset} pageWidth={pageWidth} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#fff',
  },
});
