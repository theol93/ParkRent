import React from 'react';
import { StatusBar } from 'expo-status-bar';
import Toast from 'react-native-toast-message';
import { AppProvider } from './providers/AppProvider';
import { RootNavigator } from './navigation/RootNavigator';
import { theme } from '../shared/ui/theme';

export function App() {
  return (
    <AppProvider>
      <StatusBar style="light" translucent={false} backgroundColor={theme.colors.primary} />
      <RootNavigator />
      <Toast />
    </AppProvider>
  );
}
