import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { MenuItem as MenuItemType } from '../types';
import { spacing } from '../theme/spacing';
import { colors } from '../theme/colour';

type Props = {
  item: MenuItemType;
  onAdd: () => void;
};

const MenuItem = ({ item, onAdd }: Props) => {
  return (
    <View style={styles.container}>
      {/* Item Info */}
      <View style={styles.info}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.price}>₹{item.price}</Text>
      </View>

      {/* Add Button */}
      <Pressable
        onPress={onAdd}
        style={({ pressed }) => [styles.addButton, pressed && styles.pressed]}
      >
        <Text style={styles.addText}>ADD</Text>
      </Pressable>
    </View>
  );
};

export default React.memo(MenuItem);

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderColor: colors.border,
  },
  info: {
    flex: 1,
    paddingRight: spacing.md,
  },
  name: {
    fontSize: 16,
    fontWeight: '500',
    color: colors.text,
  },
  price: {
    marginTop: spacing.xs,
    fontSize: 14,
    color: colors.subText,
  },
  addButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 6,
  },
  addText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },
  pressed: {
    opacity: 0.8,
  },
});
