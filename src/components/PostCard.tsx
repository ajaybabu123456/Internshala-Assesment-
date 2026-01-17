import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import colors from '../theme/colors';

interface PostCardProps {
  title: string;
  body: string;
}

export function PostCard({ title, body }: PostCardProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.body}>{body}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2
  },
  title: {
    color: colors.textPrimary,
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 8
  },
  body: {
    color: colors.textSecondary,
    fontSize: 14,
    lineHeight: 20
  }
});
