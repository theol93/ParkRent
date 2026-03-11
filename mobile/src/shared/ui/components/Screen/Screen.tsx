import React from 'react';
import {  type StyleProp, type ViewStyle, View } from 'react-native';


type Props = {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
};

export function Screen({ children, style }: Props) {
  return (
 
      <View style={{ flex: 1 }}>{children}</View>

  );
}

