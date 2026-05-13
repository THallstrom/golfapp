import { useEffect, useState, useMemo } from 'react';
import { Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Location from 'expo-location';
import { Shot, Club, Direction, Curve, Strike, SwingPower, GpsPos } from '../types';
import { STORAGE_KEY, CLUBS, WEDGES } from '../constants';
import { calcDistance } from '../utils';

export function useGolfShots() {
  const [shots, setShots] = useState<Shot[]>([]);
  const [active, setActive] = useState<Shot | null>(null);
  const [lastCompleted, setLastCompleted] = useState<Shot | null>(null);
  const [hasGps, setHasGps] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      setHasGps(status === 'granted');
      try {
        const stored = await AsyncStorage.getItem(STORAGE_KEY);
        if (stored) {
          const parsed = JSON.parse(stored);
          // Validate that parsed is an array of shots
          if (Array.isArray(parsed)) {
            setShots(parsed);
          } else {
            console.warn('Invalid shots data in storage, clearing');
            await AsyncStorage.removeItem(STORAGE_KEY);
          }
        }
      } catch (error) {
        console.error('Error loading shots from storage:', error);
        // Clear corrupted data
        await AsyncStorage.removeItem(STORAGE_KEY);
      }
    })();
  }, []);

  async function persist(updated: Shot[]) {
    setShots(updated);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  }

  async function getPos(): Promise<GpsPos> {
    const loc = await Location.getCurrentPositionAsync({
      accuracy: Location.Accuracy.BestForNavigation,
    });
    return { lat: loc.coords.latitude, lng: loc.coords.longitude };
  }

  async function selectClub(club: Club) {
    if (!hasGps) {
      Alert.alert('GPS saknas', 'Tillåt platstjänster för att mäta avstånd.');
      return;
    }
    setLoading(true);
    try {
      const pos = await getPos();
      setActive({
        id: Date.now().toString(),
        club,
        startPos: pos,
        timestamp: Date.now(),
        completed: false,
        direction: 'rakt',
        curve: 'straight',
        strike: 'sweet',
        swingPower: WEDGES.has(club) ? '80%' : undefined,
      });
    } finally {
      setLoading(false);
    }
  }

  async function finishShot() {
    if (!active) return;
    setLoading(true);
    try {
      const pos = await getPos();
      const completed: Shot = {
        ...active,
        endPos: pos,
        distanceM: calcDistance(active.startPos, pos),
        completed: true,
      };
      const stored = await AsyncStorage.getItem(STORAGE_KEY);
      const base: Shot[] = stored ? JSON.parse(stored) : [];
      await persist([...base, completed]);
      setLastCompleted(completed);
      setActive(null);
    } finally {
      setLoading(false);
    }
  }

  function setDirection(d: Direction) {
    if (active) setActive({ ...active, direction: d });
  }

  function setCurve(c: Curve) {
    if (active) setActive({ ...active, curve: c });
  }

  function setStrike(s: Strike) {
    if (active) setActive({ ...active, strike: s });
  }

  function setSwingPower(p: SwingPower) {
    if (active) setActive({ ...active, swingPower: p });
  }

  async function finishRound() {
    if (!active) return;
    const saved: Shot = { ...active, completed: true };
    const stored = await AsyncStorage.getItem(STORAGE_KEY);
    const base: Shot[] = stored ? JSON.parse(stored) : [];
    await persist([...base, saved]);
    setLastCompleted(saved);
    setActive(null);
  }

  function cancelShot() {
    setActive(null);
  }

  function dismissLastCompleted() {
    setLastCompleted(null);
  }

  async function clearAll() {
    await AsyncStorage.removeItem(STORAGE_KEY);
    setShots([]);
    setActive(null);
  }

  const completedShots = shots.filter((s) => s.completed && s.distanceM !== undefined);

  const avgStats = useMemo(() => {
    const stats = completedShots.reduce((acc, shot) => {
      if (!acc[shot.club]) acc[shot.club] = { total: 0, count: 0 };
      if (typeof shot.distanceM === 'number' && !isNaN(shot.distanceM)) {
        acc[shot.club].total += shot.distanceM;
        acc[shot.club].count += 1;
      }
      return acc;
    }, {} as Record<Club, { total: number; count: number }>);

    return Object.entries(stats)
      .filter(([_, { count }]) => count > 0)
      .map(([club, { total, count }]) => ({
        club: club as Club,
        avg: total / count,
      }))
      .sort((a, b) => CLUBS.indexOf(a.club) - CLUBS.indexOf(b.club));
  }, [shots]);

  return {
    shots,
    active,
    lastCompleted,
    dismissLastCompleted,
    hasGps,
    loading,
    completedShots,
    avgStats,
    selectClub,
    finishShot,
    setDirection,
    setCurve,
    setStrike,
    setSwingPower,
    cancelShot,
    finishRound,
    clearAll,
  };
}