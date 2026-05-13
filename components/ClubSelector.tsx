import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { Club, Shot } from '../types';
import { useSelectedClubs } from '../hooks/useSelectedClubs';
import { CLUB_GROUPS, getClubColor } from '../constants';
import { styles, COLORS } from '../styles';

interface ClubSelectorProps {
  active: Shot | null;
  loading: boolean;
  selectClub: (club: Club) => void;
}

export function ClubSelector({ active, loading, selectClub }: ClubSelectorProps) {
  const selectedClubs = useSelectedClubs();
  const selectedSet = new Set(selectedClubs);

  const visibleGroups = CLUB_GROUPS
    .map(group => ({ ...group, clubs: group.clubs.filter(c => selectedSet.has(c)) }))
    .filter(group => group.clubs.length > 0);

  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>
        {active ? 'Nästa klubba' : 'Välj klubba för att starta'}
      </Text>

      {visibleGroups.map(group => (
        <View key={group.label} style={{ marginBottom: 14 }}>
          <Text style={{
            fontSize: 11,
            fontWeight: '700',
            color: COLORS.gray,
            letterSpacing: 0.5,
            textTransform: 'uppercase',
            marginBottom: 6,
          }}>
            {group.label}
          </Text>
          <View style={styles.clubGrid}>
            {group.clubs.map(club => {
              const color = getClubColor(club);
              return (
                <TouchableOpacity
                  key={club}
                  style={[styles.clubBtn, { borderColor: color.border }, loading && styles.clubBtnDisabled]}
                  onPress={() => !loading && selectClub(club)}
                  activeOpacity={0.7}
                >
                  <Text style={[styles.clubBtnTxt, { color: color.text }]}>{club}</Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      ))}
    </View>
  );
}
