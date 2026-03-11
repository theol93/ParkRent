import React from 'react';
import { Text as RNText, type TextProps as RNTextProps, type TextStyle } from 'react-native';

import { theme } from '../../theme';

export type TextVariant = 'h1' | 'h2' | 'body' | 'caption';

type Props = RNTextProps & {
  variant?: TextVariant;
  color?: keyof typeof theme.colors;
};

export function Text({ variant = 'body', color = 'textPrimary', style, ...props }: Props) {
  const variantStyle = theme.typography[variant] as TextStyle;
  return (
    <RNText
      {...props}
      style={[{ color: theme.colors[color] }, variantStyle, style]}
      allowFontScaling={false}
    />
  );
}

