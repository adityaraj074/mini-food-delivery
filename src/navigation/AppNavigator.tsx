import React from 'react';
import { Pressable, Text, View, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from '../screens/HomeScreen';
import RestaurantScreen from '../screens/RestaurantScreen';
import CartScreen from '../screens/CartScreen';
import { RootStackParamList } from './types';
import { useCartStore } from '../store/cartStore';
import { colors } from '../theme/colour';

const Stack = createNativeStackNavigator<RootStackParamList>();

function CartHeaderButton({ navigation }: { navigation: any }) {
  const items = useCartStore(state => state.items);
  const count = items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <Pressable
      onPress={() => navigation.navigate('Cart')}
      style={styles.cartButton}
    >
      <Text style={styles.cartIcon}>🛒</Text>

      {count > 0 && (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{count}</Text>
        </View>
      )}
    </Pressable>
  );
}

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        {/* Home */}
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={({ navigation }) => ({
            title: 'Restaurants',
            headerRight: () => <CartHeaderButton navigation={navigation} />,
          })}
        />

        {/* Restaurant */}
        <Stack.Screen
          name="Restaurant"
          component={RestaurantScreen}
          options={({ navigation }) => ({
            title: 'Menu',
            headerRight: () => <CartHeaderButton navigation={navigation} />,
          })}
        />

        {/* Cart */}
        <Stack.Screen
          name="Cart"
          component={CartScreen}
          options={{
            title: 'Your Cart',
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  cartButton: {
    marginRight: 16,
  },
  cartIcon: {
    fontSize: 24,
  },
  badge: {
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: colors.primary,
    borderRadius: 10,
    minWidth: 18,
    height: 18,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  badgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '700',
  },
});
