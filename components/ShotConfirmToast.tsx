import React, { useEffect, useRef } from 'react';
import { Animated, Text, View } from 'react-native';
import { Shot } from '../types';
import { formatMeters } from '../utils';
import { COLORS } from '../styles';

interface Props {
  shot: Shot;
  onDismiss: () => void;
}

const DIRECTION_LABELS: Record<string, string> = {
  vänster: 'Vänster',
  rakt: 'Rakt',
  höger: 'Höger',
};

export function ShotConfirmToast({ shot, onDismiss }: Props) {
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.timing(opacity, { toValue: 1, duration: 200, useNativeDriver: true }),
      Animated.delay(2500),
      Animated.timing(opacity, { toValue: 0, duration: 300, useNativeDriver: true }),
    ]).start(onDismiss);
  }, []);

  return (
    <Animated.View style={{
      position: 'absolute',
      top: 16,
      left: 16,
      right: 16,
      opacity,
      zIndex: 100,
      backgroundColor: COLORS.green,
      borderRadius: 14,
      padding: 16,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.25,
      shadowRadius: 8,
      elevation: 8,
    }}>
      <Text style={{ color: COLORS.accent, fontSize: 11, fontWeight: '700', letterSpacing: 1, marginBottom: 6 }}>
        SLAG REGISTRERAT
      </Text>
      <Text style={{ color: COLORS.white, fontSize: 24, fontWeight: '800', marginBottom: 4 }}>
        {shot.club}
      </Text>
      <View style={{ flexDirection: 'row', gap: 16, marginTop: 4 }}>
        <Text style={{ color: '#a8d5b5', fontSize: 15 }}>
          {shot.direction ? DIRECTION_LABELS[shot.direction] : '—'}
        </Text>
        <Text style={{ color: COLORS.white, fontSize: 15, fontWeight: '700' }}>
          {formatMeters(shot.distanceM!)}
        </Text>
      </View>
    </Animated.View>
  );
}
