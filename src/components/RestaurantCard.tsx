import { View, Text, Image, Pressable, StyleSheet } from 'react-native';
import { Restaurant } from '../types';
import { spacing } from '../theme/spacing';
import { colors } from '../theme/colour';

type Props = {
  restaurant: Restaurant;
  onPress: () => void;
};

export default function RestaurantCard({ restaurant, onPress }: Props) {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      <Image source={{ uri: restaurant.image }} style={styles.image} />

      <View style={styles.info}>
        <Text style={styles.name}>{restaurant.name}</Text>
        <Text style={styles.rating}>⭐ {restaurant.rating}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.background,
    borderRadius: 12,
    marginBottom: spacing.md,
    overflow: 'hidden',
    elevation: 2,
  },
  image: {
    height: 150,
    width: '100%',
  },
  info: {
    padding: spacing.md,
  },
  name: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
  },
  rating: {
    marginTop: spacing.xs,
    color: colors.subText,
  },
});
