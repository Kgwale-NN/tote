import { Text, View } from 'react-native';

import type { ShoppingItem } from '../store/shoppingSlice';

export default function ShoppingItemRow({ item }: { item: ShoppingItem }) {
  return (
    <View style={{ flexDirection: 'row', paddingVertical: 12 }}>
      <Text style={{ flex: 1, fontSize: 17 }}>{item.name}</Text>
      <Text>Qty {item.quantity}</Text>
    </View>
  );
}