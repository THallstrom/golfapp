import { useState, useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Club } from '../types';
import { CLUBS } from '../constants';

const SETTINGS_KEY = 'golf_club_settings';

export function useSelectedClubs() {
  const [selectedClubs, setSelectedClubs] = useState<Club[]>(CLUBS);

  useFocusEffect(
    useCallback(() => {
      loadSelectedClubs();
    }, [])
  );

  async function loadSelectedClubs() {
    try {
      const stored = await AsyncStorage.getItem(SETTINGS_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          // Filtrera bort klubbor som inte finns i CLUBS (för bakåtkompatibilitet)
          const validClubs = (parsed.filter((club: string) => CLUBS.includes(club as Club)) as Club[])
            .sort((a, b) => CLUBS.indexOf(a) - CLUBS.indexOf(b));
          if (validClubs.length > 0) {
            setSelectedClubs(validClubs);
            return;
          }
        }
      }
      // Om ingen giltig data finns, använd alla klubbor
      setSelectedClubs(CLUBS);
    } catch (error) {
      console.error('Error loading selected clubs:', error);
      setSelectedClubs(CLUBS);
    }
  }

  return selectedClubs;
}