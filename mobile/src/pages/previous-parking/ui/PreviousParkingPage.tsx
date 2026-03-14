import React from 'react';
import { ActivityIndicator, FlatList, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { Screen } from '../../../shared/ui/components/Screen/Screen';
import { AppHeader } from '../../../widgets/header/ui/AppHeader';
import { theme } from '../../../shared/ui/theme';
import { Card } from '../../../shared/ui/components/Card/Card';
import { Text } from '../../../shared/ui/components/Typography/Text';
import { useParkingHistory } from '../../../entities/parking';

export function PreviousParkingPage() {
  const { data: items, isLoading } = useParkingHistory();

  return (
    <Screen>
      <AppHeader title="Previous parking" />

      <View style={{ paddingHorizontal: theme.spacing.lg, paddingTop: theme.spacing.lg, flex: 1 }}>
        <Text style={{ fontWeight: '800' }}>My Previous parking</Text>

        {isLoading ? (
          <ActivityIndicator style={{ marginTop: theme.spacing.xl }} color={theme.colors.primary} />
        ) : (
          <FlatList
            contentContainerStyle={{ paddingVertical: theme.spacing.lg, gap: theme.spacing.md }}
            data={items}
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
                      <Ionicons name="location" size={18} color={theme.colors.primary} />
                    </View>
                    <View style={{ gap: 2 }}>
                      <Text style={{ fontWeight: '800' }}>{item.label}</Text>
                      <Text variant="caption" color="textSecondary">
                        {item.spots}
                      </Text>
                    </View>
                  </View>

                  <View style={{ alignItems: 'flex-end', gap: 2 }}>
                    <Text variant="caption" color="textSecondary">
                      {item.minutes} min
                    </Text>
                    <Text variant="caption" color="textSecondary">
                      {item.place}
                    </Text>
                  </View>
                </View>
              </Card>
            )}
          />
        )}
      </View>
    </Screen>
  );
}
