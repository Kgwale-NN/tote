import { Text, View } from 'react-native';
import EmptyList from '../components/EmptyList';

export default function ShoppingListScreen() {

    return (

        <View style={{ flex: 1, padding: 24, paddingTop: 72 }}>

            <Text accessibilityRole="header" style={{ fontSize: 32, fontWeight: '700' }}>
                Shopping List
            </Text>

            <View style={{ flex: 1, justifyContent: 'center' }}>
                <EmptyList />
            </View>

        </View>

    );

}