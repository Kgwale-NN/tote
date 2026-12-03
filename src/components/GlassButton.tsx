import { GlassView, isLiquidGlassAvailable } from 'expo-glass-effect';
import { Pressable, StyleSheet, Text, View } from 'react-native';

type GlassButtonProps = {
  label: string;
  onPress: () => void;
};

export default function GlassButton({ label, onPress }: GlassButtonProps) {
  const Surface = isLiquidGlassAvailable() ? GlassView : View;

  return (
    <Surface style={styles.surface}>
      <Pressable accessibilityRole="button" onPress={onPress} style={styles.button}>
        <Text style={styles.label}>{label}</Text>
      </Pressable>
    </Surface>
  );
}

const styles = StyleSheet.create({
  surface: {
    alignSelf: 'center',
    borderRadius: 28,
    backgroundColor: 'rgba(199, 232, 210, 0.5)',
  },
  button: {
    minHeight: 54,
    justifyContent: 'center',
    paddingHorizontal: 26,
  },
  label: { color: '#184C38', fontSize: 17, fontWeight: '700' },
});