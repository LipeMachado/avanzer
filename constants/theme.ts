/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import { Platform } from 'react-native';

// App palette (fixed, not theme-dependent)
export const Palette = {
  primaryBackground: '#0c0636',
  primaryGreen: '#53ba83',
  secondaryGreen: '#9fd86b',
  black: '#000000',
  white: '#ffffff',
  gray: '#cbd5e1',
  transparent: 'transparent',
};

export const Colors = {
  light: {
    text: Palette.white,
    background: Palette.primaryBackground,
    tint: Palette.primaryGreen,
    icon: Palette.white,
    tabIconDefault: Palette.black,
    tabIconSelected: Palette.primaryGreen,
  },
  dark: {
    text: Palette.white,
    background: Palette.primaryBackground,
    tint: Palette.primaryGreen,
    icon: Palette.white,
    tabIconDefault: Palette.black,
    tabIconSelected: Palette.primaryGreen,
  },
};

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
