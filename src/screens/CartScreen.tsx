import React from 'react';
import { View, Text, FlatList, StyleSheet, Pressable } from 'react-native';
import { useCartStore } from '../store/cartStore';
import { spacing } from '../theme/spacing';
import { colors } from '../theme/colour';

export default function CartScreen() {
  const { items, updateQty, removeItem } = useCartStore();

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  if (items.length === 0) {
    return (
      <View style={styles.center}>
        <Text style={styles.empty}>Your cart is empty 🛒</Text>
        <Text style={styles.subText}>Add items from a restaurant</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.summary}>
        {totalItems} item{totalItems > 1 ? 's' : ''} in cart
      </Text>

      <FlatList
        data={items}
        keyExtractor={item => item.id.toString()}
        contentContainerStyle={{ paddingBottom: 120 }}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.row}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.price}>₹{item.price * item.quantity}</Text>
            </View>

            <View style={styles.actions}>
              <View style={styles.qtyContainer}>
                <Pressable
                  onPress={() =>
                    item.quantity > 1
                      ? updateQty(item.id, item.quantity - 1)
                      : removeItem(item.id)
                  }
                  style={styles.qtyButton}
                >
                  <Text style={styles.qtyText}>−</Text>
                </Pressable>

                <Text style={styles.qty}>{item.quantity}</Text>

                <Pressable
                  onPress={() => updateQty(item.id, item.quantity + 1)}
                  style={styles.qtyButton}
                >
                  <Text style={styles.qtyText}>+</Text>
                </Pressable>
              </View>

              <Pressable onPress={() => removeItem(item.id)}>
                <Text style={styles.remove}>Remove</Text>
              </Pressable>
            </View>
          </View>
        )}
        showsVerticalScrollIndicator={false}
      />

      {/* Bottom Total Bar */}
      <View style={styles.bottomBar}>
        <View>
          <Text style={styles.totalLabel}>Total Amount</Text>
          <Text style={styles.totalPrice}>₹{totalPrice}</Text>
        </View>

        <Pressable style={styles.checkoutBtn}>
          <Text style={styles.checkoutText}>Checkout</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: spacing.md,
    backgroundColor: colors.background,
  },
  summary: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: spacing.md,
    color: colors.text,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: spacing.md,
    marginBottom: spacing.md,
    elevation: 3,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
  },
  price: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.primary,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  qtyContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F1F1F1',
    borderRadius: 10,
  },
  qtyButton: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  qtyText: {
    fontSize: 20,
    fontWeight: '700',
  },
  qty: {
    fontSize: 16,
    fontWeight: '600',
    marginHorizontal: spacing.sm,
  },
  remove: {
    color: '#E53935',
    fontSize: 14,
    fontWeight: '600',
  },

  /* Bottom Bar */
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: spacing.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderColor: '#eee',
  },
  totalLabel: {
    fontSize: 14,
    color: colors.subText,
  },
  totalPrice: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.primary,
  },
  checkoutBtn: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: 10,
  },
  checkoutText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },

  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  empty: {
    fontSize: 18,
    fontWeight: '600',
  },
  subText: {
    marginTop: spacing.sm,
    color: colors.subText,
  },
});
