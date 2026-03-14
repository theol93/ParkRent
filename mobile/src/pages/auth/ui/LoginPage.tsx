import React from 'react';
import { View } from 'react-native';

import { Screen } from '../../../shared/ui/components/Screen/Screen';
import { Text } from '../../../shared/ui/components/Typography/Text';
import { Button } from '../../../shared/ui/components/Button/Button';
import { theme } from '../../../shared/ui/theme';
import { useAuth } from '../../../app/providers/AuthProvider';
import { useSignIn } from '../../../features/auth';

export function LoginPage() {
  const { signIn } = useAuth();
  const [login, { isLoading }] = useSignIn();

  const handleSignIn = () => {
    login({ email: 'john@example.com', password: 'password' })
      .unwrap()
      .then(() => signIn());
  };

  return (
    <Screen style={{ padding: theme.spacing.xl }}>
      <View style={{ flex: 1, justifyContent: 'center', gap: theme.spacing.lg }}>
        <Text variant="h1">ParkRent</Text>
        <Text color="textSecondary">Sign in to access your parking account.</Text>
        <Button title={isLoading ? 'Signing in...' : 'Sign in'} onPress={handleSignIn} />
      </View>
    </Screen>
  );
}
