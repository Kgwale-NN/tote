import { Alert, Text, View } from 'react-native';
import GlassButton from '../components/GlassButton';
import EmptyList from '../components/EmptyList';

export default function ShoppingListScreen() {

    return (

        <View style={{ flex: 1, padding: 24, paddingTop: 72 }}>

            <Text accessibilityRole="header" style={{ fontSize: 32, fontWeight: '700', textAlign: 'center' }}>
                Shopping List
            </Text>

            <View style={{ flex: 1, justifyContent: 'center' }}>
                <EmptyList onAdd={() => Alert.alert('Add item', 'The button works.')} />
            </View>

        </View>



    );

}