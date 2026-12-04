import { useCallback, useState } from 'react';
import { View } from 'react-native';
import { Provider } from 'react-redux';
import { store } from './src/store';

import ShoppingListScreen from './src/screens/ShoppingListScreen';
import SplashScreen from './src/screens/SplashScreen';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);

  const finishSplash = useCallback(() => {
    setShowSplash(false);
  }, []);

  return (

    <Provider store={store}>
      <View style={{ flex: 1 }}>
        <ShoppingListScreen />
        {showSplash && <SplashScreen onFinish={finishSplash} />}
      </View>
    </Provider>
  );
}