import React from 'react';
import { Pressable, type PressableProps, type StyleProp, type ViewStyle } from 'react-native';

import { theme } from '../../theme';
import { Text } from '../Typography/Text';

type Props = PressableProps & {
  title: string;
  variant?: 'primary' | 'secondary';
  style?: StyleProp<ViewStyle>;
};

export function Button({ title, variant = 'primary', style, ...props }: Props) {
  const isPrimary = variant === 'primary';
  return (
    <Pressable
      {...props}
      style={({ pressed }) => [
        {
          backgroundColor: isPrimary ? theme.colors.primary : theme.colors.primarySoft,
          paddingVertical: theme.spacing.sm,
          paddingHorizontal: theme.spacing.lg,
          borderRadius: theme.borderRadius.md,
          opacity: pressed ? 0.85 : 1,
          alignItems: 'center',
        },
        style as any,
      ]}
    >
      <Text color={isPrimary ? 'background' : 'primary'} style={{ fontWeight: '700' }}>
        {title}
      </Text>
    </Pressable>
  );
}

