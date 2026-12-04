import { Pressable, StyleSheet, Text, View } from 'react-native';

import type { ShoppingItem } from '../store/shoppingSlice';

type ShoppingItemRowProps = {
  item: ShoppingItem;
  onToggle: () => void;
};

export default function ShoppingItemRow({ item, onToggle }: ShoppingItemRowProps) {
  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityLabel={`${item.name}, quantity ${item.quantity}`}
      accessibilityState={{ checked: item.purchased }}
      onPress={onToggle}
      style={styles.row}
    >
      <View style={[styles.circle, item.purchased && styles.checked]}>
        {item.purchased && <Text style={styles.checkmark}>✓</Text>}
      </View>
      <Text style={[styles.name, item.purchased && styles.crossed]}>{item.name}</Text>
      <Text>Qty {item.quantity}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { minHeight: 48, flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 8 },
  circle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: '#184C38',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checked: { backgroundColor: '#184C38' },
  checkmark: { color: '#FFFFFF', fontWeight: '700' },
  name: { flex: 1, fontSize: 17 },
  crossed: { color: '#466356', textDecorationLine: 'line-through' },
});
