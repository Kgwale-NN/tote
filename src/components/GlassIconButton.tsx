import type { ComponentProps } from 'react';
import { GlassView, isLiquidGlassAvailable } from 'expo-glass-effect';
import { SymbolView } from 'expo-symbols';
import { Pressable, StyleSheet, View } from 'react-native';

type GlassIconButtonProps = {
  icon: ComponentProps<typeof SymbolView>['name'];
  label: string;
  tintColor: string;
  onPress: () => void;
};

export default function GlassIconButton({ icon, label, tintColor, onPress }: GlassIconButtonProps) {
  const useGlass = isLiquidGlassAvailable();

  return (
    <Pressable accessibilityRole="button" accessibilityLabel={label} onPress={onPress} style={styles.button}>
      {({ pressed }) => (
        <View
          pointerEvents="none"
          style={[styles.surface, !useGlass && styles.fallback, pressed && styles.pressed]}
        >
          {useGlass && (
            <GlassView
              style={[StyleSheet.absoluteFill, styles.glass]}
              glassEffectStyle="regular"
              tintColor="rgba(199, 232, 210, 0.30)"
            />
          )}
          <SymbolView name={icon} size={19} tintColor={tintColor} />
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { minWidth: 44, minHeight: 44, alignItems: 'center', justifyContent: 'center' },
  surface: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  glass: { borderRadius: 18 },
  fallback: { backgroundColor: '#EDF8F1', borderWidth: 1, borderColor: '#D7E9DD' },
  pressed: { transform: [{ scale: 0.94 }] },
});
