import { useCallback, useState } from 'react';
import { Alert, FlatList, Text, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';

import EmptyList from '../components/EmptyList';
import GlassButton from '../components/GlassButton';
import ItemForm from '../components/ItemForm';
import ShoppingFeedback from '../components/ShoppingFeedback';
import ShoppingItemRow from '../components/ShoppingItemRow';
import type { RootState } from '../store';
import { addItem, deleteItem, editItem, togglePurchased } from '../store/shoppingSlice';
import type { ShoppingItem } from '../store/shoppingSlice';

export default function ShoppingListScreen() {
    const [formOpen, setFormOpen] = useState(false);
    const [editingItem, setEditingItem] = useState<ShoppingItem | null>(null);
    const [feedback, setFeedback] = useState<{ text: string } | null>(null);
    const items = useSelector((state: RootState) => state.shopping);
    const dispatch = useDispatch();
    const dismissFeedback = useCallback(() => setFeedback(null), []);

    function openForm(item: ShoppingItem | null) {
        setEditingItem(item);
        setFormOpen(true);
    }

    function saveItem(name: string, quantity: number) {
        if (editingItem) {
            dispatch(editItem({ id: editingItem.id, name, quantity }));
            setFeedback({ text: `${name} updated` });
        } else {
            dispatch(addItem(name, quantity));
            setFeedback({ text: `${name} added` });
        }
        setFormOpen(false);
    }

    function confirmDelete(item: ShoppingItem) {
        Alert.alert('Delete item?', `Remove ${item.name} from your shopping list?`, [
            { text: 'Cancel', style: 'cancel' },
            {
                text: 'Delete',
                style: 'destructive',
                onPress: () => {
                    dispatch(deleteItem(item.id));
                    setFeedback({ text: `${item.name} removed` });
                },
            },
        ]);
    }

    return (
        <View style={{ flex: 1, padding: 24, paddingTop: 72 }}>
            <Text accessibilityRole="header" style={{ fontSize: 32, fontWeight: '700', textAlign: 'center' }}>
                Shopping List
            </Text>

            {items.length === 0 ? (
                <View style={{ flex: 1, justifyContent: 'center' }}>
                    <EmptyList onAdd={() => openForm(null)} />
                </View>
            ) : (
                <FlatList
                    data={items}
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) => (
                        <ShoppingItemRow
                            item={item}
                            onToggle={() => dispatch(togglePurchased(item.id))}
                            onEdit={() => openForm(item)}
                            onDelete={() => confirmDelete(item)}
                        />
                    )}
                    ListHeaderComponent={
                        <GlassButton label="+ Add item" onPress={() => openForm(null)} />
                    }
                    ListHeaderComponentStyle={{ paddingTop: 14, paddingBottom: 18 }}
                    contentContainerStyle={{ paddingBottom: 56 }}
                />
            )}

            <ItemForm
                visible={formOpen}
                item={editingItem}
                onClose={() => setFormOpen(false)}
                onSave={saveItem}
            />
            {feedback && <ShoppingFeedback message={feedback} onDismiss={dismissFeedback} />}
        </View>
    );
}
