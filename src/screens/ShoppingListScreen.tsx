import { useState } from 'react';
import { FlatList, Text, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';

import EmptyList from '../components/EmptyList';
import GlassButton from '../components/GlassButton';
import ItemForm from '../components/ItemForm';
import ShoppingItemRow from '../components/ShoppingItemRow';
import type { RootState } from '../store';
import { addItem, togglePurchased } from '../store/shoppingSlice';

export default function ShoppingListScreen() {
    const [formOpen, setFormOpen] = useState(false);
    const items = useSelector((state: RootState) => state.shopping);
    const dispatch = useDispatch();

    return (
        <View style={{ flex: 1, padding: 24, paddingTop: 72 }}>
            <Text accessibilityRole="header" style={{ fontSize: 32, fontWeight: '700', textAlign: 'center' }}>
                Shopping List
            </Text>

            {items.length === 0 ? (
                <View style={{ flex: 1, justifyContent: 'center' }}>
                    <EmptyList onAdd={() => setFormOpen(true)} />
                </View>
            ) : (
                <FlatList
                    data={items}
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) => (
                        <ShoppingItemRow
                            item={item}
                            onToggle={() => dispatch(togglePurchased(item.id))}
                        />
                    )}
                    ListHeaderComponent={
                        <GlassButton label="+ Add item" onPress={() => setFormOpen(true)} />
                    }
                />
            )}

            <ItemForm
                visible={formOpen}
                onClose={() => setFormOpen(false)}
                onSave={(name, quantity) => {
                    dispatch(addItem(name, quantity));
                    setFormOpen(false);
                }}
            />
        </View>
    );
}
