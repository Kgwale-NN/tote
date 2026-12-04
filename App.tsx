import { useCallback, useState } from 'react';
import { ActivityIndicator, Button, StyleSheet, Text, View } from 'react-native';
import { Provider } from 'react-redux';
import { store } from './src/store';

import ShoppingListScreen from './src/screens/ShoppingListScreen';
import SplashScreen from './src/screens/SplashScreen';
import useShoppingStorage from './src/storage/useShoppingStorage';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const { status, saveError, retryLoad, retrySave } = useShoppingStorage();

  const finishSplash = useCallback(() => {
    setShowSplash(false);
  }, []);

  return (

    <Provider store={store}>
      <View style={styles.app}>
        {status === 'ready' ? (
          <ShoppingListScreen />
        ) : (
          <View style={styles.status}>
            {status === 'loading' ? (
              <ActivityIndicator accessibilityLabel="Loading your shopping list" color="#184C38" />
            ) : (
              <>
                <Text accessibilityRole="alert">Tote couldn’t open your saved list.</Text>
                <Button title="Try again" onPress={retryLoad} color="#184C38" />
              </>
            )}
          </View>
        )}
        {saveError && (
          <View style={styles.saveError}>
            <Text accessibilityRole="alert">Your changes couldn’t be saved.</Text>
            <Button title="Retry save" onPress={retrySave} color="#184C38" />
          </View>
        )}
        {showSplash && <SplashScreen onFinish={finishSplash} />}
      </View>
    </Provider>
  );
}

const styles = StyleSheet.create({
  app: { flex: 1 },
  status: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 8, padding: 24 },
  saveError: { alignItems: 'center', paddingHorizontal: 24, paddingTop: 8, paddingBottom: 32 },
});
