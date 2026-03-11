import React from 'react';
import { Pressable, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { Screen } from '../../../shared/ui/components/Screen/Screen';
import { Text } from '../../../shared/ui/components/Typography/Text';
import { theme } from '../../../shared/ui/theme';
import { AppHeader } from '../../../widgets/header/ui/AppHeader';
import { Card } from '../../../shared/ui/components/Card/Card';

export function HomePage() {
  return (
    <Screen>
      <AppHeader title="Home" />

      <View style={{ paddingHorizontal: theme.spacing.lg, paddingTop: theme.spacing.lg, gap: theme.spacing.lg }}>
        <Text variant="h2" style={{ marginTop: theme.spacing.xs }}>
          Hi, John!
        </Text>

        <View style={{ gap: theme.spacing.sm }}>
          <Text style={{ fontWeight: '700' }}>Reserved parking spaces</Text>

          <Card>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: theme.spacing.md }}>
              <View style={{ flex: 1, gap: theme.spacing.xs }}>
                <Text style={{ fontWeight: '700' }}>Marina diamond, Dubai Marina</Text>
                <Text variant="caption" color="textSecondary">
                  A03 (Base 2) • 1 Car Spot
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
                <Text variant="caption" color="textSecondary">
                  Start
                </Text>
                <Text style={{ fontWeight: '700' }}>10:00 AM</Text>
                <Text variant="caption" color="textSecondary">
                  11 Apr, 2021
                </Text>
              </View>

              <View style={{ gap: 2, alignItems: 'flex-end' }}>
                <Text variant="caption" color="textSecondary">
                  End
                </Text>
                <Text style={{ fontWeight: '700' }}>11:00 PM</Text>
                <Text variant="caption" color="textSecondary">
                  11 Apr, 2021
                </Text>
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
                <Pressable
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: 12,
                    backgroundColor: theme.colors.primarySoft,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Ionicons name="call" size={16} color={theme.colors.primary} />
                </Pressable>
                <Pressable
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: 12,
                    backgroundColor: theme.colors.primarySoft,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Ionicons name="navigate" size={16} color={theme.colors.primary} />
                </Pressable>
                <Pressable
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: 12,
                    backgroundColor: theme.colors.primarySoft,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Ionicons name="share-social" size={16} color={theme.colors.primary} />
                </Pressable>
              </View>
              <Text style={{ fontWeight: '800' }}>600 AED</Text>
            </View>
          </Card>
        </View>

        <View style={{ gap: theme.spacing.sm }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end' }}>
            <Text style={{ fontWeight: '700' }}>Previous parking</Text>
            <Text variant="caption" color="textSecondary">
              View all
            </Text>
          </View>

          <Card>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <View style={{ gap: 2 }}>
                <Text variant="caption" color="textSecondary">
                  City Tower
                </Text>
                <Text style={{ fontWeight: '700' }}>Home</Text>
                <Text variant="caption" color="textSecondary">
                  1 Car Spot
                </Text>
              </View>
              <Text style={{ fontWeight: '800' }}>60 AED</Text>
            </View>
          </Card>
        </View>

        <View style={{ gap: theme.spacing.sm, paddingBottom: theme.spacing.xxl }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end' }}>
            <Text style={{ fontWeight: '700' }}>Cars</Text>
            <Text variant="caption" color="textSecondary">
              View all
            </Text>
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
                  <Text style={{ fontWeight: '700' }}>Mercedes G 63</Text>
                  <Text variant="caption" color="textSecondary">
                    A 6102
                  </Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={18} color={theme.colors.textSecondary} />
            </View>
          </Card>
        </View>
      </View>
    </Screen>
  );
}

