import { SymbolView } from 'expo-symbols';

type BasketIconProps = {
  size?: number;
};

export default function BasketIcon({ size = 64 }: BasketIconProps) {
  return (
    <SymbolView
      name={{
        ios: 'basket.fill',
        android: 'shopping_basket',
        web: 'shopping_basket',
      }}
      size={size}
      tintColor="#184C38"
    />
  );
}