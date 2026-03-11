import React from 'react';
import { Pressable, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { Screen } from '../../../shared/ui/components/Screen/Screen';
import { theme } from '../../../shared/ui/theme';
import { AppHeader } from '../../../widgets/header/ui/AppHeader';
import { Text } from '../../../shared/ui/components/Typography/Text';

function MapPin({ color }: { color: string }) {
  return (
    <View style={{ alignItems: 'center' }}>
      <View
        style={{
          width: 16,
          height: 16,
          borderRadius: 8,
          backgroundColor: color,
          borderWidth: 3,
          borderColor: '#fff',
        }}
      />
      <View style={{ width: 2, height: 8, backgroundColor: 'rgba(0,0,0,0.25)' }} />
    </View>
  );
}

export function MapPage() {
  return (
    <Screen>
      <AppHeader title="Map" />

      <View style={{ paddingHorizontal: theme.spacing.lg, paddingTop: theme.spacing.lg }}>
        <View
          style={{
            backgroundColor: theme.colors.background,
            borderRadius: theme.borderRadius.lg,
            borderWidth: 1,
            borderColor: theme.colors.border,
            paddingHorizontal: theme.spacing.md,
            height: 44,
            flexDirection: 'row',
            alignItems: 'center',
            gap: theme.spacing.sm,
          }}
        >
          <Ionicons name="search" size={18} color={theme.colors.textSecondary} />
          <TextInput
            placeholder="Where to park?"
            placeholderTextColor={theme.colors.textSecondary}
            style={{ flex: 1, color: theme.colors.textPrimary }}
          />
        </View>
      </View>

      <View style={{ flex: 1, padding: theme.spacing.lg }}>
        <View
          style={{
            flex: 1,
            borderRadius: theme.borderRadius.xl,
            overflow: 'hidden',
            borderWidth: 1,
            borderColor: theme.colors.border,
            backgroundColor: '#EEF2FF',
          }}
        >
          {/* Mock map surface */}
          <View style={{ position: 'absolute', inset: 0, opacity: 0.25 }}>
            {Array.from({ length: 10 }).map((_, i) => (
              <View
                key={`h-${i}`}
                style={{
                  position: 'absolute',
                  left: 0,
                  right: 0,
                  top: i * 48,
                  height: 1,
                  backgroundColor: '#94A3B8',
                }}
              />
            ))}
            {Array.from({ length: 8 }).map((_, i) => (
              <View
                key={`v-${i}`}
                style={{
                  position: 'absolute',
                  top: 0,
                  bottom: 0,
                  left: i * 52,
                  width: 1,
                  backgroundColor: '#94A3B8',
                }}
              />
            ))}
          </View>

          <View style={{ position: 'absolute', left: '22%', top: '28%' }}>
            <MapPin color={theme.colors.primary} />
          </View>
          <View style={{ position: 'absolute', left: '60%', top: '40%' }}>
            <MapPin color="#38BDF8" />
          </View>
          <View style={{ position: 'absolute', left: '40%', top: '62%' }}>
            <MapPin color="#34D399" />
          </View>
          <View style={{ position: 'absolute', left: '72%', top: '68%' }}>
            <MapPin color="#A78BFA" />
          </View>

          <Pressable
            hitSlop={10}
            style={{
              position: 'absolute',
              right: theme.spacing.md,
              bottom: theme.spacing.md,
              width: 44,
              height: 44,
              borderRadius: 16,
              backgroundColor: '#fff',
              alignItems: 'center',
              justifyContent: 'center',
              borderWidth: 1,
              borderColor: theme.colors.border,
            }}
          >
            <Ionicons name="locate" size={20} color={theme.colors.textPrimary} />
          </Pressable>

          <View
            style={{
              position: 'absolute',
              left: theme.spacing.md,
              right: theme.spacing.md,
              bottom: theme.spacing.md,
              transform: [{ translateY: 76 }],
            }}
          >
            <View
              style={{
                backgroundColor: '#fff',
                borderWidth: 1,
                borderColor: theme.colors.border,
                borderRadius: theme.borderRadius.lg,
                padding: theme.spacing.md,
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <View style={{ gap: 2 }}>
                <Text style={{ fontWeight: '800' }}>City Tower</Text>
                <Text variant="caption" color="textSecondary">
                  Home • 1 Car Spot
                </Text>
              </View>
              <View
                style={{
                  backgroundColor: theme.colors.primarySoft,
                  paddingHorizontal: theme.spacing.md,
                  paddingVertical: theme.spacing.xs,
                  borderRadius: theme.borderRadius.pill,
                }}
              >
                <Text color="primary" variant="caption" style={{ fontWeight: '800' }}>
                  60 AED
                </Text>
              </View>
            </View>
          </View>
        </View>
      </View>
    </Screen>
  );
}

