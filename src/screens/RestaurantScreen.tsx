import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { fetchRestaurantById } from '../api/restaurantApi';
import { useCartStore } from '../store/cartStore';
import MenuItem from '../components/MenuItem';
import { RootStackParamList } from '../navigation/types';
import { spacing } from '../theme/spacing';
import { colors } from '../theme/colour';
import { Restaurant } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Restaurant'>;

export default function RestaurantScreen({ route }: Props) {
  const { id } = route.params;

  const addItem = useCartStore(state => state.addItem);

  const { data, isLoading, error } = useQuery<Restaurant>({
    queryKey: ['restaurant', id],
    queryFn: () => fetchRestaurantById(id),
  });

  if (isLoading) {
    return <Text style={styles.center}>Loading menu...</Text>;
  }

  if (error || !data) {
    return <Text style={styles.center}>Failed to load restaurant</Text>;
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>{data.name}</Text>
        <Text style={styles.rating}>⭐ {data.rating}</Text>
      </View>

      {/* Menu List */}
      <FlatList
        data={data.menu}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <MenuItem item={item} onAdd={() => addItem(item)} />
        )}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    padding: spacing.md,
    borderBottomWidth: 1,
    borderColor: colors.border,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.text,
  },
  rating: {
    marginTop: spacing.xs,
    color: colors.subText,
  },
  list: {
    paddingHorizontal: spacing.md,
  },
  center: {
    marginTop: spacing.xl,
    textAlign: 'center',
    color: colors.text,
  },
});
