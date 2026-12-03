import { StyleSheet, Text, View } from 'react-native';
import GlassButton from './GlassButton';

import BasketIcon from './BasketIcon';

export default function EmptyList({ onAdd }: { onAdd: () => void }) {
    return (
        <View style={styles.container}>
            <BasketIcon size={44} />
            <Text style={styles.title}>Your list is empty</Text>
            <Text style={styles.hint}>Add something you need for your next shop.</Text>

            <View style={{ marginTop: 4 }}>
                <GlassButton label="+ Add item" onPress={onAdd} />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { alignItems: 'center', gap: 8, paddingVertical: 48 },
    title: { color: '#184C38', fontSize: 20, fontWeight: '600' },
    hint: { color: '#466356', textAlign: 'center' },
});