import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { Club, Shot } from '../types';
import { useSelectedClubs } from '../hooks/useSelectedClubs';
import { styles } from '../styles';

interface ClubSelectorProps {
  active: Shot | null;
  loading: boolean;
  selectClub: (club: Club) => void;
}

export function ClubSelector({ active, loading, selectClub }: ClubSelectorProps) {
  const selectedClubs = useSelectedClubs();

  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>
        {active ? 'Nästa klubba (avslutar nuvarande slag)' : 'Välj klubba för att starta'}
      </Text>
      <View style={styles.clubGrid}>
        {selectedClubs.map((club) => (
          <TouchableOpacity
            key={club}
            style={[styles.clubBtn, loading && styles.clubBtnDisabled]}
            onPress={() => !loading && selectClub(club)}
            activeOpacity={0.7}
          >
            <Text style={styles.clubBtnTxt}>{club}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}