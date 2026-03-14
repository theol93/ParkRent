import React from 'react';
import { ActivityIndicator, FlatList, Pressable, View } from 'react-native';

import { Screen } from '../../../shared/ui/components/Screen/Screen';
import { Text } from '../../../shared/ui/components/Typography/Text';
import { theme } from '../../../shared/ui/theme';
import { useCommunityPosts } from '../../../entities/community';

export function CommunityPage() {
  const { data, isLoading } = useCommunityPosts();

  return (
    <Screen>
      <View style={{ paddingHorizontal: theme.spacing.xl, paddingTop: theme.spacing.lg }}>
        <Text variant="h1">Community</Text>
        <Text color="textSecondary" style={{ marginTop: theme.spacing.xs }}>
          Ask, share, and help others park better.
        </Text>
      </View>

      {isLoading ? (
        <ActivityIndicator style={{ marginTop: theme.spacing.xl }} color={theme.colors.primary} />
      ) : (
        <FlatList
          contentContainerStyle={{
            paddingHorizontal: theme.spacing.xl,
            paddingTop: theme.spacing.lg,
            paddingBottom: theme.spacing.xxl,
            gap: theme.spacing.md,
          }}
          data={data}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <Pressable
              style={({ pressed }) => [
                {
                  backgroundColor: theme.colors.surface,
                  borderRadius: theme.borderRadius.lg,
                  padding: theme.spacing.lg,
                  borderWidth: 1,
                  borderColor: theme.colors.border,
                  opacity: pressed ? 0.9 : 1,
                },
              ]}
            >
              <View style={{ gap: theme.spacing.sm }}>
                <Text variant="caption" color="textSecondary">
                  {item.author}
                </Text>
                <Text variant="h2">{item.title}</Text>
                <Text color="textSecondary">{item.body}</Text>

                <View style={{ flexDirection: 'row', gap: theme.spacing.lg, marginTop: theme.spacing.xs }}>
                  <Text variant="caption" color="textSecondary">
                    {item.likes} likes
                  </Text>
                  <Text variant="caption" color="textSecondary">
                    {item.comments} comments
                  </Text>
                </View>
              </View>
            </Pressable>
          )}
        />
      )}
    </Screen>
  );
}
