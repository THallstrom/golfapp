import React, { useState, useCallback, useMemo } from 'react';
import { Modal, ScrollView, StatusBar, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Club, Shot } from '../types';
import { Statistics } from './Statistics';
import { COLORS } from '../styles';
import { STORAGE_KEY } from '../constants';
import { testShots } from '../testData';

export function StatsScreen() {
  const [completedShots, setCompletedShots] = useState<Shot[]>([]);
  const [showConfirm, setShowConfirm] = useState(false);

  useFocusEffect(
    useCallback(() => {
      loadShots();
    }, [])
  );

  async function loadShots() {
    const stored = await AsyncStorage.getItem(STORAGE_KEY);
    if (!stored) { setCompletedShots([]); return; }
    try {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed)) {
        setCompletedShots(parsed.filter((s: Shot) => s.completed && typeof s.distanceM === 'number'));
      }
    } catch {
      setCompletedShots([]);
    }
  }

  async function confirmClear() {
    await AsyncStorage.removeItem(STORAGE_KEY);
    setCompletedShots([]);
    setShowConfirm(false);
  }

  async function deleteShot(id: string) {
    const updated = completedShots.filter(s => s.id !== id);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    setCompletedShots(updated);
  }

  const avgStats = useMemo(() => {
    const shotsToShow = completedShots.length > 0 ? completedShots : testShots;

    const groups = shotsToShow.reduce((acc, shot) => {
      if (typeof shot.distanceM !== 'number' || isNaN(shot.distanceM)) return acc;
      if (!acc[shot.club]) acc[shot.club] = [] as Shot[];
      acc[shot.club].push(shot);
      return acc;
    }, {} as Record<string, Shot[]>);

    return Object.entries(groups)
      .filter(([_, shots]) => shots.length > 0)
      .map(([club, allShots]) => {
        const recent = [...allShots]
          .sort((a, b) => b.timestamp - a.timestamp)
          .slice(0, 14);

        const distances = [...recent.map(s => s.distanceM!)]
          .sort((a, b) => a - b);
        const trim = distances.length >= 6 ? 2 : 0;
        const trimmed = distances.slice(trim, distances.length - trim);
        const avg = trimmed.reduce((sum, d) => sum + d, 0) / trimmed.length;

        return {
          club: club as Club,
          avg,
          count: recent.length,
          shots: recent,
        };
      })
      .sort((a, b) => b.avg - a.avg);
  }, [completedShots]);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.grayLight }}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.green} />

      <View style={{
        backgroundColor: COLORS.green,
        paddingHorizontal: 20,
        paddingVertical: 14,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
        <Text style={{ color: COLORS.white, fontSize: 20, fontWeight: '700' }}>Statistik</Text>
        {completedShots.length > 0 && (
          <TouchableOpacity onPress={() => setShowConfirm(true)}>
            <Text style={{ color: COLORS.accent, fontSize: 15 }}>Radera</Text>
          </TouchableOpacity>
        )}
        {completedShots.length === 0 && <View style={{ width: 50 }} />}
      </View>

      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingBottom: 40 }}>
        {completedShots.length === 0 && (
          <View style={{ alignItems: 'center', marginTop: 16, marginBottom: 4 }}>
            <Text style={{ color: COLORS.gray, fontSize: 12, fontStyle: 'italic' }}>Visar exempeldata — spela egna slag för att ersätta</Text>
          </View>
        )}
        <Statistics avgStats={avgStats} onDeleteShot={deleteShot} />
      </ScrollView>
      <Modal visible={showConfirm} transparent animationType="fade">
        <View style={{
          flex: 1,
          backgroundColor: 'rgba(0,0,0,0.55)',
          justifyContent: 'center',
          alignItems: 'center',
          padding: 32,
        }}>
          <View style={{
            backgroundColor: COLORS.white,
            borderRadius: 18,
            padding: 28,
            width: '100%',
          }}>
            <Text style={{ fontSize: 18, fontWeight: '800', color: COLORS.green, marginBottom: 10 }}>
              Radera alla slag?
            </Text>
            <Text style={{ fontSize: 14, color: COLORS.gray, lineHeight: 20, marginBottom: 24 }}>
              Är du säker på att du vill radera slagen? Det går inte att ångra.
            </Text>
            <View style={{ flexDirection: 'row', gap: 12 }}>
              <TouchableOpacity
                style={{
                  flex: 1,
                  borderRadius: 10,
                  paddingVertical: 13,
                  alignItems: 'center',
                  borderWidth: 1.5,
                  borderColor: COLORS.green,
                }}
                onPress={() => setShowConfirm(false)}
              >
                <Text style={{ color: COLORS.green, fontWeight: '700', fontSize: 15 }}>Avbryt</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={{
                  flex: 1,
                  borderRadius: 10,
                  paddingVertical: 13,
                  alignItems: 'center',
                  backgroundColor: '#c0392b',
                }}
                onPress={confirmClear}
              >
                <Text style={{ color: COLORS.white, fontWeight: '700', fontSize: 15 }}>Radera</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}
