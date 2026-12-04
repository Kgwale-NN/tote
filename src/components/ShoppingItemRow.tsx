import { Pressable, StyleSheet, Text, View } from 'react-native';

import type { ShoppingItem } from '../store/shoppingSlice';
import GlassIconButton from './GlassIconButton';

type ShoppingItemRowProps = {
  item: ShoppingItem;
  onToggle: () => void;
  onEdit: () => void;
  onDelete: () => void;
};

export default function ShoppingItemRow({ item, onToggle, onEdit, onDelete }: ShoppingItemRowProps) {
  return (
    <View style={styles.row}>
      <Pressable
        accessibilityRole="checkbox"
        accessibilityLabel={`${item.name}, quantity ${item.quantity}`}
        accessibilityState={{ checked: item.purchased }}
        onPress={onToggle}
        style={styles.item}
      >
        <View style={[styles.circle, item.purchased && styles.checked]}>
          {item.purchased && <Text style={styles.checkmark}>✓</Text>}
        </View>
        <Text style={[styles.name, item.purchased && styles.crossed]}>{item.name}</Text>
        <Text style={styles.quantity}>Qty {item.quantity}</Text>
      </Pressable>
      <GlassIconButton
        icon={{ ios: 'pencil', android: 'edit', web: 'edit' }}
        label={`Edit ${item.name}`}
        tintColor="#184C38"
        onPress={onEdit}
      />
      <GlassIconButton
        icon={{ ios: 'trash', android: 'delete', web: 'delete' }}
        label={`Delete ${item.name}`}
        tintColor="#A52B36"
        onPress={onDelete}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 2 },
  item: { flex: 1, minHeight: 56, flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 8 },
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
  quantity: { color: '#466356', fontVariant: ['tabular-nums'] },
  crossed: { color: '#466356', textDecorationLine: 'line-through' },
});
