import { useEffect, useState } from 'react';
import { KeyboardAvoidingView, Modal, Platform, Pressable, StyleSheet, Text, TextInput } from 'react-native';

import type { ShoppingItem } from '../store/shoppingSlice';

type ItemFormProps = {
    visible: boolean;
    item: ShoppingItem | null;
    onClose: () => void;
    onSave: (name: string, quantity: number) => void;
};

export default function ItemForm({ visible, item, onClose, onSave }: ItemFormProps) {
    const [name, setName] = useState('');
    const [quantity, setQuantity] = useState('1');
    const [error, setError] = useState('');

    useEffect(() => {
        if (visible) {
            setName(item?.name ?? '');
            setQuantity(String(item?.quantity ?? 1));
            setError('');
        }
    }, [visible, item]);

    function saveItem() {
        const itemName = name.trim();
        const amount = Number(quantity);

        if (!itemName) {
            setError('Enter an item name.');
            return;
        }

        if (!/^\d+$/.test(quantity.trim()) || !Number.isSafeInteger(amount) || amount < 1) {
            setError('Enter a whole number of 1 or more.');
            return;
        }

        onSave(itemName, amount);
    }

    return (

        <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
            <KeyboardAvoidingView
                style={styles.backdrop}
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
            >
                <Pressable style={styles.dismissArea} onPress={onClose} accessible={false}>
                    <Pressable
                        style={styles.panel}
                        onPress={(event) => event.stopPropagation()}
                        accessible={false}
                        accessibilityViewIsModal
                    >
                        <Text style={styles.title} accessibilityRole="header">
                            {item ? 'Edit item' : 'Add item'}
                        </Text>

                        <Text style={styles.label}>Item name</Text>
                        <TextInput
                            accessibilityLabel="Item name"
                            placeholder="e.g. Apples"
                            value={name}
                            onChangeText={setName}
                            style={styles.input}
                        />

                        <Text style={styles.label}>Quantity</Text>
                        <TextInput
                            accessibilityLabel="Quantity"
                            keyboardType="number-pad"
                            value={quantity}
                            onChangeText={setQuantity}
                            style={styles.input}
                        />

                        {error ? <Text accessibilityRole="alert" style={styles.error}>{error}</Text> : null}

                        <Pressable accessibilityRole="button" onPress={saveItem} style={styles.save}>
                            <Text style={styles.saveText}>{item ? 'Save changes' : 'Add to list'}</Text>
                        </Pressable>
                        <Pressable accessibilityRole="button" onPress={onClose} style={styles.cancel}>
                            <Text style={styles.cancelText}>Cancel</Text>
                        </Pressable>
                    </Pressable>
                </Pressable>
            </KeyboardAvoidingView>
        </Modal>
    );
}

const styles = StyleSheet.create({
    backdrop: { flex: 1, justifyContent: 'flex-end', backgroundColor: '#00000055' },
    panel: {
        backgroundColor: 'white',
        borderTopLeftRadius: 28,
        borderTopRightRadius: 28,
        padding: 24,
        paddingBottom: 40,
    },
    title: { fontSize: 24, fontWeight: '700', color: '#184C38' },
    cancel: { marginTop: 4, minHeight: 44, alignItems: 'center', justifyContent: 'center' },
    cancelText: { color: '#184C38', fontSize: 16 },
    save: {
        marginTop: 20,
        minHeight: 50,
        borderRadius: 16,
        backgroundColor: '#184C38',
        alignItems: 'center',
        justifyContent: 'center',
    },
    saveText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
    error: { color: '#A52B36', marginTop: 8 },

    label: { color: '#184C38', fontWeight: '600', marginTop: 16 },
    input: {
        minHeight: 48,
        marginTop: 6,
        paddingHorizontal: 12,
        borderRadius: 12,
        backgroundColor: '#EDF8F1',
        color: '#184C38',
        fontSize: 16,
    },

    dismissArea: {
        flex: 1,
        justifyContent: 'flex-end',
    },

});
