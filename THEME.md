# The Park at 14th - Global Theme System

This document describes the global theme system for the park-at-14th-app, which matches the color scheme and typography from the park14thmk web app.

## Overview

The theme system is located in `/constants/theme.ts` and provides:
- **Colors**: Midnight luxury palette with champagne gold accents
- **Typography**: Playfair Display for headings, system fonts for body text
- **Spacing**: Consistent spacing scale
- **Shadows**: Card and button shadows
- **Border Radius**: Consistent border radius values
- **Gradients**: Pre-defined gradient colors

## Usage

### Importing the Theme

```typescript
import { Colors, Typography, Spacing, BorderRadius, Shadows, Fonts } from '../constants/theme';
```

Or use the utility helpers:

```typescript
import { Colors, Typography, CommonStyles } from '../utils/theme';
```

### Colors

The color system uses the "Midnight Luxury Palette" from park14thmk:

```typescript
// Base colors
Colors.background      // #050505 - Obsidian black
Colors.foreground      // #FFFFFF - White
Colors.primary         // #D4AF37 - Champagne gold
Colors.card            // #121212 - Dark card background

// Text colors
Colors.text.primary    // White
Colors.text.secondary  // Light gray
Colors.text.muted      // Medium gray
Colors.text.gold       // Gold accent

// Background variants
Colors.bg.primary      // Main background
Colors.bg.card         // Card background
Colors.bg.muted        // Muted background
```

### Typography

Use the typography scale for consistent text styling:

```typescript
// Display fonts (Playfair Display)
Typography.display.xl  // 36px, bold
Typography.display.lg  // 30px, bold
Typography.display.md  // 24px, bold
Typography.display.sm  // 20px, semibold

// Body fonts (System)
Typography.body.xl    // 18px
Typography.body.lg    // 16px
Typography.body.md    // 14px
Typography.body.sm    // 12px

// Headings
Typography.heading.h1  // 32px, bold
Typography.heading.h2  // 24px, bold
Typography.heading.h3  // 20px, semibold
Typography.heading.h4  // 18px, semibold
```

### Example Usage

```typescript
import { StyleSheet } from 'react-native';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '../constants/theme';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    padding: Spacing.md,
  },
  title: {
    ...Typography.display.md,
    color: Colors.foreground,
    marginBottom: Spacing.lg,
  },
  card: {
    backgroundColor: Colors.card,
    borderRadius: BorderRadius['2xl'],
    padding: Spacing.md,
    ...Shadows.card,
  },
  button: {
    backgroundColor: Colors.primary,
    borderRadius: BorderRadius.full,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    ...Shadows.button,
  },
  buttonText: {
    ...Typography.body.lg,
    color: Colors.primaryForeground,
    fontWeight: '600',
  },
});
```

### Common Styles

The `CommonStyles` object in `/src/utils/theme.ts` provides pre-defined styles:

```typescript
import { CommonStyles } from '../utils/theme';

// Use directly
<Text style={CommonStyles.displayText}>Title</Text>
<View style={CommonStyles.card}>...</View>
<Pressable style={CommonStyles.primaryButton}>
  <Text style={CommonStyles.primaryButtonText}>Button</Text>
</Pressable>
```

### Fonts

The app uses:
- **Display Font**: Playfair Display (loaded via `@expo-google-fonts/playfair-display`)
- **Body Font**: System default sans-serif

Fonts are automatically loaded in components that need them. Use `Fonts.display` or `Fonts.body` to reference them in styles.

## Color Palette Reference

| Color | Hex | Usage |
|-------|-----|-------|
| Background | `#050505` | Main app background |
| Card | `#121212` | Card backgrounds |
| Primary/Gold | `#D4AF37` | Buttons, accents, highlights |
| Foreground | `#FFFFFF` | Primary text |
| Muted | `#262626` | Muted backgrounds |
| Muted Foreground | `#A3A3A3` | Secondary text |
| Border | `#333333` | Borders and dividers |

## Migration Guide

When updating existing components:

1. Replace hardcoded colors with `Colors.*` values
2. Replace hardcoded font sizes with `Typography.*` values
3. Replace hardcoded spacing with `Spacing.*` values
4. Replace hardcoded border radius with `BorderRadius.*` values
5. Use `Shadows.*` for consistent shadow styling

Example migration:

```typescript
// Before
const styles = StyleSheet.create({
  container: {
    backgroundColor: '#000000',
    padding: 16,
    borderRadius: 12,
  },
  text: {
    fontSize: 16,
    color: '#FFFFFF',
  },
});

// After
import { Colors, Typography, Spacing, BorderRadius } from '../constants/theme';

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.background,
    padding: Spacing.md,
    borderRadius: BorderRadius.lg,
  },
  text: {
    ...Typography.body.lg,
    color: Colors.foreground,
  },
});
```

