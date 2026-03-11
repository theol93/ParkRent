import React from 'react';
import { View, Pressable, type ViewStyle } from 'react-native';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import { theme } from '../../../shared/ui/theme';

function iconName(routeName: string, focused: boolean): keyof typeof Ionicons.glyphMap {
  switch (routeName) {
    case 'Home':
      return focused ? 'home' : 'home-outline';
    case 'Map':
      return focused ? 'map' : 'map-outline';
    case 'Cars':
      return focused ? 'car' : 'car-outline';
    case 'Parking':
      return focused ? 'time' : 'time-outline';
    default:
      return focused ? 'ellipse' : 'ellipse-outline';
  }
}

export function CustomTabBar({ state, descriptors, navigation }: BottomTabBarProps) {
  return (
    <View
      style={
        {
          backgroundColor: theme.colors.tabBar,
          paddingHorizontal: theme.spacing.lg,
          paddingTop: theme.spacing.sm,
          paddingBottom: theme.spacing.lg,
          borderTopLeftRadius: theme.borderRadius.xl,
          borderTopRightRadius: theme.borderRadius.xl,
        } satisfies ViewStyle
      }
    >
      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        {state.routes.map((route, index) => {
          const { options } = descriptors[route.key];
          const isFocused = state.index === index;

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          return (
            <Pressable
              key={route.key}
              accessibilityRole="button"
              accessibilityState={isFocused ? { selected: true } : {}}
              accessibilityLabel={options.tabBarAccessibilityLabel}
              testID={options.tabBarButtonTestID}
              onPress={onPress}
              hitSlop={10}
              style={{
                width: 56,
                height: 40,
                borderRadius: theme.borderRadius.pill,
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: isFocused ? 'rgba(91, 99, 246, 0.18)' : 'transparent',
              }}
            >
              <Ionicons
                name={iconName(route.name, isFocused)}
                size={22}
                color={isFocused ? theme.colors.primary : theme.colors.tabBarMuted}
              />
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

