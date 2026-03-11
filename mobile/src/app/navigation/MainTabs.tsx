import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import type { MainTabParamList } from './types';
import { HomePage } from '@/pages/home/ui/HomePage';
import { MapPage } from '@/pages/map/ui/MapPage';
import { CarsPage } from '@/pages/cars/ui/CarsPage';
import { PreviousParkingPage } from '@/pages/previous-parking/ui/PreviousParkingPage';
import { CustomTabBar } from '@/widgets/tab-bar/ui/CustomTabBar';

const Tabs = createBottomTabNavigator<MainTabParamList>();

export function MainTabs() {
  return (
    <Tabs.Navigator screenOptions={{ headerShown: false }} tabBar={(props) => <CustomTabBar {...props} />}>
      <Tabs.Screen name="Home" component={HomePage} />
      <Tabs.Screen name="Map" component={MapPage} />
      <Tabs.Screen name="Cars" component={CarsPage} />
      <Tabs.Screen name="Parking" component={PreviousParkingPage} />
    </Tabs.Navigator>
  );
}

