import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { StatusBar as RNStatusBar, Platform } from 'react-native';
import { AppProvider } from './providers/AppProvider';
import { RootNavigator } from './navigation/RootNavigator';
import { theme } from '../shared/ui/theme';

export function App() {
  return (
    <AppProvider>
      <RNStatusBar
        barStyle="light-content"
        translucent={false}
        backgroundColor={Platform.OS === 'android' ? theme.colors.primary : undefined}
      />
      <StatusBar style="light" translucent={false} backgroundColor={theme.colors.primary} />
      <RootNavigator />
    </AppProvider>
  );
}

