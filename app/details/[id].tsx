import { Stack, useLocalSearchParams } from 'expo-router';
import React from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text, View } from 'react-native';

import { useFetch } from '../../hooks/useFetch';
import { Post } from '../../types';

export default function PostDetailsScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();

  const { data, loading, error } = useFetch<Post>(
    id && /^\d+$/.test(id)
      ? `https://jsonplaceholder.typicode.com/posts/${id}`
      : 'https://jsonplaceholder.typicode.com/posts/0'
  );

  if (!id || !/^\d+$/.test(id)) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>Invalid post id.</Text>
      </View>
    );
  }

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>Error: {error.message}</Text>
      </View>
    );
  }

  if (!data) {
    return (
      <View style={styles.center}>
        <Text>No post found.</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Stack.Screen options={{ title: `Post #${data.id}` }} />
      <View style={styles.card}>
        <Text style={styles.label}>Title</Text>
        <Text style={styles.title}>{data.title}</Text>

        <Text style={[styles.label, styles.sectionSpacing]}>Content</Text>
        <Text style={styles.body}>{data.body}</Text>

        <Text style={[styles.meta, styles.sectionSpacing]}>User ID: {data.userId}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  label: {
    fontSize: 12,
    color: '#6b7280',
    textTransform: 'uppercase',
    letterSpacing: 0.4,
    marginBottom: 6,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#111827',
  },
  body: {
    fontSize: 16,
    lineHeight: 24,
    color: '#1f2937',
  },
  meta: {
    fontSize: 14,
    color: '#6b7280',
  },
  sectionSpacing: {
    marginTop: 18,
  },
  error: {
    color: '#dc2626',
    fontSize: 16,
  },
});