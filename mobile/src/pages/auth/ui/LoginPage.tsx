import React from 'react';
import { View } from 'react-native';

import { Screen } from '../../../shared/ui/components/Screen/Screen';
import { Text } from '../../../shared/ui/components/Typography/Text';
import { Button } from '../../../shared/ui/components/Button/Button';
import { theme } from '../../../shared/ui/theme';
import { useAuth } from '../../../app/providers/AuthProvider';

export function LoginPage() {
  const { signIn } = useAuth();

  return (
    <Screen style={{ padding: theme.spacing.xl }}>
      <View style={{ flex: 1, justifyContent: 'center', gap: theme.spacing.lg }}>
        <Text variant="h1">ParkRent</Text>
        <Text color="textSecondary">
          This is a placeholder login screen. Hook up your real auth flow in `processes/auth`.
        </Text>
        <Button title="Sign in (mock)" onPress={signIn} />
      </View>
    </Screen>
  );
}

