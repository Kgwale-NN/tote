import { GlassView, isLiquidGlassAvailable } from 'expo-glass-effect';
import { useEffect, useRef } from 'react';
import {AccessibilityInfo,Animated,Easing,StyleSheet,useWindowDimensions,View,} from 'react-native';

import BasketIcon from '../components/BasketIcon';

type SplashScreenProps = {
  onFinish: () => void;
};

export default function SplashScreen({ onFinish }: SplashScreenProps) {
  const { width } = useWindowDimensions();
  const scale = useRef(new Animated.Value((width / 168) * 1.35)).current;
  const opacity = useRef(new Animated.Value(1)).current;
  const Tile = isLiquidGlassAvailable() ? GlassView : View;

  useEffect(() => {
    let active = true;

    function play(reduceMotion: boolean) {
      if (!active) return;

      const fade = Animated.timing(opacity, {
        toValue: 0,
        duration: 250,
        useNativeDriver: true,
      });

      const zoom = Animated.timing(scale, {
        toValue: 1,
        duration: 750,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      });

      const animation = reduceMotion ? fade : Animated.sequence([zoom, fade]);
      animation.start(({ finished }) => {
        if (active && finished) onFinish();
      });
    }

    AccessibilityInfo.isReduceMotionEnabled().then(play, () => play(true));

    return () => {
      active = false;
      scale.stopAnimation();
      opacity.stopAnimation();
    };
  }, [onFinish, opacity, scale]);

  return (
    <Animated.View style={[StyleSheet.absoluteFill, styles.screen, { opacity }]}>
      <View style={styles.mintCircle} />

      <Animated.View style={{ transform: [{ scale }] }}>
        <Tile style={styles.tile}>
          <BasketIcon size={80} />
        </Tile>
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#EDF8F1',
  },
  mintCircle: {
    position: 'absolute',
    top: '32%',
    left: '18%',
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: '#B9E5CA',
  },
  tile: {
    width: 168,
    height: 168,
    borderRadius: 42,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
  },
});