import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  View
} from 'react-native';
import { PostCard } from '../components/PostCard';
import { usePosts } from '../hooks/usePosts';
import colors from '../theme/colors';
import { Post } from '../types/post';

const STORAGE_KEY = '@saved_search_query';

export function HomeScreen() {
  const { posts, loading, error, refreshing, refresh } = usePosts();
  const [search, setSearch] = useState<string>('');
  const [initializing, setInitializing] = useState<boolean>(true);

  useEffect(() => {
    const restoreSearch = async () => {
      try {
        const saved = await AsyncStorage.getItem(STORAGE_KEY);
        if (saved) {
          setSearch(saved);
        }
      } finally {
        setInitializing(false);
      }
    };

    restoreSearch();
  }, []);

  useEffect(() => {
    AsyncStorage.setItem(STORAGE_KEY, search).catch(() => {
      // Silently ignore persistence errors
    });
  }, [search]);

  const filteredPosts = useMemo(() => {
    if (!search.trim()) {
      return posts;
    }

    const query = search.trim().toLowerCase();
    return posts.filter((post: Post) => post.title.toLowerCase().includes(query));
  }, [posts, search]);

  const showEmptyState = !loading && filteredPosts.length === 0;

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.header}>Posts</Text>

        <TextInput
          value={search}
          onChangeText={setSearch}
          placeholder="Search posts by title"
          placeholderTextColor={colors.muted}
          style={styles.searchInput}
          autoCapitalize="none"
          autoCorrect={false}
          accessibilityLabel="Search posts"
        />

        {loading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={colors.accent} />
            <Text style={styles.loadingText}>Fetching posts...</Text>
          </View>
        ) : error ? (
          <View style={styles.messageContainer}>
            <Text style={styles.errorText}>{error}</Text>
          </View>
        ) : (
          <FlatList
            data={filteredPosts}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => <PostCard title={item.title} body={item.body} />}
            contentContainerStyle={[styles.listContent, showEmptyState && styles.emptyListContent]}
            refreshControl={<RefreshControl refreshing={refreshing} onRefresh={refresh} tintColor={colors.accent} />}
            ListEmptyComponent={
              showEmptyState ? (
                <Text style={styles.emptyText}>No posts found.</Text>
              ) : null
            }
          />
        )}

        {initializing && (
          <View style={styles.overlay} pointerEvents="none">
            <ActivityIndicator size="small" color={colors.accent} />
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background
  },
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 12
  },
  header: {
    fontSize: 24,
    fontWeight: '800',
    color: colors.textPrimary,
    marginBottom: 12
  },
  searchInput: {
    backgroundColor: colors.surface,
    color: colors.textPrimary,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 12,
    fontSize: 15
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  loadingText: {
    color: colors.textSecondary,
    marginTop: 10
  },
  messageContainer: {
    paddingVertical: 24,
    alignItems: 'center'
  },
  errorText: {
    color: colors.danger,
    fontSize: 15,
    textAlign: 'center'
  },
  listContent: {
    paddingBottom: 16
  },
  emptyListContent: {
    flexGrow: 1,
    justifyContent: 'center'
  },
  emptyText: {
    color: colors.muted,
    fontSize: 15,
    textAlign: 'center'
  },
  overlay: {
    position: 'absolute',
    top: 0,
    right: 0,
    left: 0,
    height: 4,
    justifyContent: 'center',
    alignItems: 'center'
  }
});
