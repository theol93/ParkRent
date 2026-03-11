import React from 'react';
import { View, type ViewProps } from 'react-native';

import { theme } from '../../theme';

export function Card({ style, ...props }: ViewProps) {
  return (
    <View
      {...props}
      style={[
        {
          backgroundColor: theme.colors.background,
          borderWidth: 1,
          borderColor: theme.colors.border,
          borderRadius: theme.borderRadius.lg,
          padding: theme.spacing.md,
        },
        style,
      ]}
    />
  );
}

