import { useEffect, useRef } from 'react';
import { AccessibilityInfo, Animated, Platform, StyleSheet, Text } from 'react-native';

type ShoppingFeedbackProps = {
  message: { text: string };
  onDismiss: () => void;
};

export default function ShoppingFeedback({ message, onDismiss }: ShoppingFeedbackProps) {
  const opacity = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    opacity.setValue(1);
    if (Platform.OS === 'ios') {
      AccessibilityInfo.announceForAccessibilityWithOptions(message.text, { queue: true });
    }

    const animation = Animated.sequence([
      Animated.delay(2400),
      Animated.timing(opacity, { toValue: 0, duration: 220, useNativeDriver: true }),
    ]);
    animation.start(({ finished }) => {
      if (finished) onDismiss();
    });

    return () => animation.stop();
  }, [message, onDismiss, opacity]);

  return (
    <Animated.View pointerEvents="none" style={[styles.position, { opacity }]}>
      <Text accessibilityLiveRegion="polite" style={styles.message}>
        {message.text}
      </Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  position: { position: 'absolute', left: 24, right: 24, bottom: 36, alignItems: 'center' },
  message: {
    backgroundColor: '#184C38',
    color: '#FFFFFF',
    borderRadius: 20,
    overflow: 'hidden',
    paddingVertical: 12,
    paddingHorizontal: 18,
    fontSize: 15,
    fontWeight: '600',
    textAlign: 'center',
  },
});
