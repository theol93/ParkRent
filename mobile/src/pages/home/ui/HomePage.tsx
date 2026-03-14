import React from 'react';
import { Pressable, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { Screen } from '../../../shared/ui/components/Screen/Screen';
import { Text } from '../../../shared/ui/components/Typography/Text';
import { theme } from '../../../shared/ui/theme';
import { AppHeader } from '../../../widgets/header/ui/AppHeader';
import { Card } from '../../../shared/ui/components/Card/Card';
import { useCurrentUser } from '../../../entities/user';
import { useActiveReservation, useParkingHistory } from '../../../entities/parking';
import { useCars } from '../../../entities/car';

export function HomePage() {
  const { data: user } = useCurrentUser();
  const { data: reservation } = useActiveReservation();
  const { data: history } = useParkingHistory();
  const { data: cars } = useCars();

  const latestHistory = history?.[0];
  const firstCar = cars?.[0];

  return (
    <Screen>
      <AppHeader title="Home" />

      <View style={{ paddingHorizontal: theme.spacing.lg, paddingTop: theme.spacing.lg, gap: theme.spacing.lg }}>
        <Text variant="h2" style={{ marginTop: theme.spacing.xs }}>
          Hi, {user?.name ?? '...'}!
        </Text>

        {reservation && (
          <View style={{ gap: theme.spacing.sm }}>
            <Text style={{ fontWeight: '700' }}>Reserved parking spaces</Text>

            <Card>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: theme.spacing.md }}>
                <View style={{ flex: 1, gap: theme.spacing.xs }}>
                  <Text style={{ fontWeight: '700' }}>{reservation.location}</Text>
                  <Text variant="caption" color="textSecondary">
                    {reservation.sublocation}
                  </Text>
                </View>
                <View
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: theme.borderRadius.md,
                    borderWidth: 1,
                    borderColor: theme.colors.border,
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: theme.colors.surface,
                  }}
                >
                  <Ionicons name="qr-code" size={24} color={theme.colors.textPrimary} />
                </View>
              </View>

              <View
                style={{
                  marginTop: theme.spacing.md,
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'flex-end',
                }}
              >
                <View style={{ gap: 2 }}>
                  <Text variant="caption" color="textSecondary">Start</Text>
                  <Text style={{ fontWeight: '700' }}>{reservation.startTime}</Text>
                  <Text variant="caption" color="textSecondary">{reservation.startDate}</Text>
                </View>
                <View style={{ gap: 2, alignItems: 'flex-end' }}>
                  <Text variant="caption" color="textSecondary">End</Text>
                  <Text style={{ fontWeight: '700' }}>{reservation.endTime}</Text>
                  <Text variant="caption" color="textSecondary">{reservation.endDate}</Text>
                </View>
              </View>

              <View
                style={{
                  marginTop: theme.spacing.md,
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <View style={{ flexDirection: 'row', gap: theme.spacing.sm }}>
                  {(['call', 'navigate', 'share-social'] as const).map((icon) => (
                    <Pressable
                      key={icon}
                      style={{
                        width: 34,
                        height: 34,
                        borderRadius: 12,
                        backgroundColor: theme.colors.primarySoft,
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Ionicons name={icon} size={16} color={theme.colors.primary} />
                    </Pressable>
                  ))}
                </View>
                <Text style={{ fontWeight: '800' }}>{reservation.priceAed} AED</Text>
              </View>
            </Card>
          </View>
        )}

        {latestHistory && (
          <View style={{ gap: theme.spacing.sm }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end' }}>
              <Text style={{ fontWeight: '700' }}>Previous parking</Text>
              <Text variant="caption" color="textSecondary">View all</Text>
            </View>

            <Card>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <View style={{ gap: 2 }}>
                  <Text variant="caption" color="textSecondary">{latestHistory.place}</Text>
                  <Text style={{ fontWeight: '700' }}>{latestHistory.label}</Text>
                  <Text variant="caption" color="textSecondary">{latestHistory.spots}</Text>
                </View>
                <Text style={{ fontWeight: '800' }}>{latestHistory.minutes} AED</Text>
              </View>
            </Card>
          </View>
        )}

        {firstCar && (
          <View style={{ gap: theme.spacing.sm, paddingBottom: theme.spacing.xxl }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end' }}>
              <Text style={{ fontWeight: '700' }}>Cars</Text>
              <Text variant="caption" color="textSecondary">View all</Text>
            </View>

            <Card>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: theme.spacing.sm }}>
                  <View
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: 12,
                      backgroundColor: theme.colors.primarySoft,
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Ionicons name="car" size={16} color={theme.colors.primary} />
                  </View>
                  <View style={{ gap: 2 }}>
                    <Text style={{ fontWeight: '700' }}>{firstCar.title}</Text>
                    <Text variant="caption" color="textSecondary">{firstCar.plate}</Text>
                  </View>
                </View>
                <Ionicons name="chevron-forward" size={18} color={theme.colors.textSecondary} />
              </View>
            </Card>
          </View>
        )}
      </View>
    </Screen>
  );
}
