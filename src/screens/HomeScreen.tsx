import { FlatList, Text, View } from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { fetchRestaurants } from '../api/restaurantApi';
import RestaurantCard from '../components/RestaurantCard';

export default function HomeScreen({ navigation }: any) {
  const { data, isLoading, error } = useQuery({
    queryKey: ['restaurants'],
    queryFn: fetchRestaurants,
  });

  if (isLoading) return <Text>Loading restaurants...</Text>;
  if (error) return <Text>Something went wrong</Text>;

  return (
    <FlatList
      data={data}
      keyExtractor={item => item.id.toString()}
      contentContainerStyle={{ padding: 16 }}
      renderItem={({ item }) => (
        <RestaurantCard
          restaurant={item}
          onPress={() => navigation.navigate('Restaurant', { id: item.id })}
        />
      )}
      showsVerticalScrollIndicator={false}
    />
  );
}
