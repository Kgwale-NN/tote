import { useCallback, useState } from 'react';
import { View } from 'react-native';

import ShoppingListScreen from './src/screens/ShoppingListScreen';
import SplashScreen from './src/screens/SplashScreen';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);

  const finishSplash = useCallback(() => {
    setShowSplash(false);
  }, []);

  return (
    <View style={{ flex: 1 }}>
      <ShoppingListScreen />
      {showSplash && <SplashScreen onFinish={finishSplash} />}
    </View>
  );
}