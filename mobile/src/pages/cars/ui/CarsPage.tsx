import React from 'react';
import { ActivityIndicator, FlatList, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { Screen } from '../../../shared/ui/components/Screen/Screen';
import { AppHeader } from '../../../widgets/header/ui/AppHeader';
import { theme } from '../../../shared/ui/theme';
import { Card } from '../../../shared/ui/components/Card/Card';
import { Text } from '../../../shared/ui/components/Typography/Text';
import { useCars } from '../../../entities/car';

export function CarsPage() {
  const { data: cars, isLoading } = useCars();

  return (
    <Screen>
      <AppHeader title="Cars" />

      <View style={{ paddingHorizontal: theme.spacing.lg, paddingTop: theme.spacing.lg, flex: 1 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <Text style={{ fontWeight: '800' }}>My Cars</Text>
          <Text variant="caption" color="textSecondary">
            + Add new car
          </Text>
        </View>

        {isLoading ? (
          <ActivityIndicator style={{ marginTop: theme.spacing.xl }} color={theme.colors.primary} />
        ) : (
          <FlatList
            contentContainerStyle={{ paddingVertical: theme.spacing.lg, gap: theme.spacing.md }}
            data={cars}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <Card>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: theme.spacing.sm }}>
                    <View
                      style={{
                        width: 36,
                        height: 36,
                        borderRadius: 14,
                        backgroundColor: theme.colors.primarySoft,
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Ionicons name="car" size={18} color={theme.colors.primary} />
                    </View>
                    <View style={{ gap: 2 }}>
                      <Text style={{ fontWeight: '800' }}>{item.title}</Text>
                      <Text variant="caption" color="textSecondary">
                        {item.plate}
                      </Text>
                    </View>
                  </View>
                  <Ionicons name="chevron-forward" size={18} color={theme.colors.textSecondary} />
                </View>
              </Card>
            )}
          />
        )}
      </View>
    </Screen>
  );
}
