import { Text, View } from 'react-native';
import { useState } from 'react';
import ItemForm from '../components/ItemForm';
import EmptyList from '../components/EmptyList';

export default function ShoppingListScreen() {

    const [formOpen, setFormOpen] = useState(false);

    return (

        <View style={{ flex: 1, padding: 24, paddingTop: 72 }}>

            <Text accessibilityRole="header" style={{ fontSize: 32, fontWeight: '700', textAlign: 'center' }}>
                Shopping List
            </Text>

            <View style={{ flex: 1, justifyContent: 'center' }}>
                <EmptyList onAdd={() => setFormOpen(true)} />
                <ItemForm visible={formOpen} onClose={() => setFormOpen(false)} />
            </View>

        </View>



    );

}