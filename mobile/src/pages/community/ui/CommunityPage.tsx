import React, { useMemo } from 'react';
import { FlatList, Pressable, View } from 'react-native';

import { Screen } from '../../../shared/ui/components/Screen/Screen';
import { Text } from '../../../shared/ui/components/Typography/Text';
import { theme } from '../../../shared/ui/theme';

type Post = {
  id: string;
  author: string;
  title: string;
  body: string;
  likes: number;
  comments: number;
};

export function CommunityPage() {
  const data = useMemo<Post[]>(
    () => [
      {
        id: '1',
        author: 'ParkRent',
        title: 'Welcome to the community',
        body: 'Share tips about parking spots, safety, and neighborhood rules.',
        likes: 128,
        comments: 24,
      },
      {
        id: '2',
        author: 'Alex',
        title: 'Covered spots near downtown?',
        body: 'Any recommendations for covered parking after 7pm?',
        likes: 41,
        comments: 9,
      },
      {
        id: '3',
        author: 'Maria',
        title: 'EV charging availability',
        body: 'Which garages have the most reliable chargers?',
        likes: 56,
        comments: 12,
      },
    ],
    [],
  );

  return (
    <Screen>
      <View style={{ paddingHorizontal: theme.spacing.xl, paddingTop: theme.spacing.lg }}>
        <Text variant="h1">Community</Text>
        <Text color="textSecondary" style={{ marginTop: theme.spacing.xs }}>
          Ask, share, and help others park better.
        </Text>
      </View>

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
    </Screen>
  );
}

