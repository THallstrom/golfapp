import React from 'react';
import { Text, View } from 'react-native';
import { Shot } from '../types';
import { metersToYards } from '../utils';
import { styles } from '../styles';

interface ShotHistoryProps {
  completedShots: Shot[];
}

export function ShotHistory({ completedShots }: ShotHistoryProps) {
  if (completedShots.length === 0) return null;

  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Slag ({completedShots.length})</Text>
      {[...completedShots].reverse().map((shot) => (
        <View key={shot.id} style={styles.shotCard}>
          <View>
            <Text style={styles.shotClub}>{shot.club}</Text>
            <Text style={styles.shotMeta}>
              {shot.direction ?? '—'}
            </Text>
          </View>
          <Text style={styles.shotDist}>{metersToYards(shot.distanceM!)}</Text>
        </View>
      ))}
    </View>
  );
}