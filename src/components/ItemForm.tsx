import { useState } from 'react';
import { KeyboardAvoidingView, Modal, Platform, Pressable, StyleSheet, Text, TextInput, View, } from 'react-native';

type ItemFormProps = {
    visible: boolean;
    onClose: () => void;
};

export default function ItemForm({ visible, onClose }: ItemFormProps) {

    const [name, setName] = useState('');
    const [quantity, setQuantity] = useState('1');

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
                    >                    <Text style={styles.title} accessibilityRole="header">Add item</Text>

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
                        <Pressable accessibilityRole="button" onPress={onClose} style={styles.cancel}>
                            <Text>Cancel</Text>
                        </Pressable>
                    </Pressable>
                </Pressable>            </KeyboardAvoidingView>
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
    cancel: { minHeight: 44, justifyContent: 'center', alignSelf: 'flex-start' },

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
