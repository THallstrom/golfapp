import React, { useState, useCallback, useMemo } from 'react';
import { ScrollView, StatusBar, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Club, Shot } from '../types';
import { Statistics } from './Statistics';
import { COLORS } from '../styles';
import { STORAGE_KEY } from '../constants';

export function StatsScreen() {
  const [completedShots, setCompletedShots] = useState<Shot[]>([]);

  useFocusEffect(
    useCallback(() => {
      AsyncStorage.getItem(STORAGE_KEY).then((stored) => {
        if (!stored) { setCompletedShots([]); return; }
        try {
          const parsed = JSON.parse(stored);
          if (Array.isArray(parsed)) {
            setCompletedShots(parsed.filter((s: Shot) => s.completed && typeof s.distanceM === 'number'));
          }
        } catch {
          setCompletedShots([]);
        }
      });
    }, [])
  );

  const avgStats = useMemo(() => {
    const groups = completedShots.reduce((acc, shot) => {
      if (typeof shot.distanceM !== 'number' || isNaN(shot.distanceM)) return acc;
      if (!acc[shot.club]) acc[shot.club] = { total: 0, shots: [] as Shot[] };
      acc[shot.club].total += shot.distanceM;
      acc[shot.club].shots.push(shot);
      return acc;
    }, {} as Record<string, { total: number; shots: Shot[] }>);

    return Object.entries(groups)
      .filter(([_, { shots }]) => shots.length > 0)
      .map(([club, { total, shots }]) => ({
        club: club as Club,
        avg: total / shots.length,
        count: shots.length,
        shots,
      }))
      .sort((a, b) => b.avg - a.avg);
  }, [completedShots]);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.grayLight }}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.green} />

      <View style={{
        backgroundColor: COLORS.green,
        paddingHorizontal: 20,
        paddingVertical: 14,
        alignItems: 'center',
      }}>
        <Text style={{ color: COLORS.white, fontSize: 20, fontWeight: '700' }}>Statistik</Text>
      </View>

      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingBottom: 40 }}>
        {avgStats.length === 0 ? (
          <View style={{ alignItems: 'center', marginTop: 60 }}>
            <Text style={{ color: COLORS.gray, fontSize: 16 }}>Inga slag registrerade ännu</Text>
            <Text style={{ color: COLORS.gray, fontSize: 13, marginTop: 8 }}>Spela några slag så visas din statistik här</Text>
          </View>
        ) : (
          <Statistics avgStats={avgStats} />
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
