import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { Shot, Direction } from '../types';
import { DIRECTIONS } from '../constants';
import { styles, COLORS } from '../styles';

interface ActiveShotCardProps {
  active: Shot;
  setDirection: (d: Direction) => void;
  cancelShot: () => void;
  finishRound: () => void;
}

export function ActiveShotCard({ active, setDirection, cancelShot, finishRound }: ActiveShotCardProps) {
  return (
    <View style={styles.activeCard}>
      <Text style={styles.activeLabel}>AKTIVT SLAG</Text>
      <Text style={styles.activeClub}>{active.club}</Text>

      <Text style={styles.groupLabel}>Riktning</Text>
      <View style={styles.btnRow}>
        {DIRECTIONS.map((d) => (
          <TouchableOpacity
            key={d}
            style={[styles.optBtn, active.direction === d && styles.optBtnOn]}
            onPress={() => setDirection(d)}
          >
            <Text style={[styles.optBtnTxt, active.direction === d && styles.optBtnTxtOn]}>
              {d}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.hint}>
        Gå till bollen och välj nästa klubba — det avslutar detta slag automatiskt
      </Text>

      <View style={{ flexDirection: 'row', gap: 10, marginTop: 12 }}>
        <TouchableOpacity
          style={{
            flex: 1,
            backgroundColor: COLORS.greenLight,
            borderRadius: 8,
            paddingVertical: 10,
            alignItems: 'center',
          }}
          onPress={finishRound}
        >
          <Text style={{ color: COLORS.white, fontSize: 13, fontWeight: '700' }}>Avsluta hålet</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={{
            flex: 1,
            borderRadius: 8,
            paddingVertical: 10,
            alignItems: 'center',
            borderWidth: 1.5,
            borderColor: COLORS.accent,
          }}
          onPress={cancelShot}
        >
          <Text style={{ color: COLORS.accent, fontSize: 13, fontWeight: '700' }}>Avbryt slag</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}