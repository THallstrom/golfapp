import { useEffect, useState } from 'react';
import {
  Alert,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Location from 'expo-location';

// --- Types ---
type Club =
  | 'Driver' | '3-trä' | '5-trä'
  | '4-järn' | '5-järn' | '6-järn' | '7-järn' | '8-järn' | '9-järn'
  | 'PW' | 'SW' | 'Putter';

type Direction = 'vänster' | 'rakt' | 'höger';
type Curve = 'ingen' | 'draw' | 'fade';

interface GpsPos { lat: number; lng: number }

interface Shot {
  id: string;
  club: Club;
  startPos: GpsPos;
  endPos?: GpsPos;
  distanceM?: number;
  direction?: Direction;
  curve?: Curve;
  timestamp: number;
  completed: boolean;
}

// --- Constants ---
const CLUBS: Club[] = [
  'Driver', '3-trä', '5-trä',
  '4-järn', '5-järn', '6-järn', '7-järn', '8-järn', '9-järn',
  'PW', 'SW', 'Putter',
];
const DIRECTIONS: Direction[] = ['vänster', 'rakt', 'höger'];
const CURVES: Curve[] = ['ingen', 'draw', 'fade'];
const STORAGE_KEY = 'golf_shots_v1';

// --- Haversine distance (meters) ---
function calcDistance(a: GpsPos, b: GpsPos): number {
  const R = 6371000;
  const toRad = (d: number) => (d * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const x =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(x), Math.sqrt(1 - x));
}

function metersToYards(m: number): string {
  return `${Math.round(m)}m / ${Math.round(m * 1.094)}y`;
}

// --- App ---
export default function App() {
  const [shots, setShots] = useState<Shot[]>([]);
  const [active, setActive] = useState<Shot | null>(null);
  const [hasGps, setHasGps] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      setHasGps(status === 'granted');
      const stored = await AsyncStorage.getItem(STORAGE_KEY);
      if (stored) setShots(JSON.parse(stored));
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

      let updatedShots = shots;

      // Stäng pågående slag
      if (active) {
        const completed: Shot = {
          ...active,
          endPos: pos,
          distanceM: calcDistance(active.startPos, pos),
          completed: true,
        };
        updatedShots = [...shots, completed];
        await persist(updatedShots);
      }

      // Starta nytt slag
      setActive({
        id: Date.now().toString(),
        club,
        startPos: pos,
        timestamp: Date.now(),
        completed: false,
      });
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

  async function finishRound() {
    if (!active) return;
    // Spara sista slag utan slutposition (vi vet inte var green är)
    await persist([...shots, { ...active, completed: true }]);
    setActive(null);
  }

  async function clearAll() {
    Alert.alert('Rensa alla slag?', 'Det går inte att ångra.', [
      { text: 'Avbryt', style: 'cancel' },
      {
        text: 'Rensa',
        style: 'destructive',
        onPress: async () => {
          await AsyncStorage.removeItem(STORAGE_KEY);
          setShots([]);
          setActive(null);
        },
      },
    ]);
  }

  const completedShots = shots.filter((s) => s.completed && s.distanceM !== undefined);

  // Beräkna statistik per klubba
  const stats = completedShots.reduce((acc, shot) => {
    if (!acc[shot.club]) acc[shot.club] = { total: 0, count: 0 };
    acc[shot.club].total += shot.distanceM!;
    acc[shot.club].count += 1;
    return acc;
  }, {} as Record<Club, { total: number; count: number }>);

  const avgStats = Object.entries(stats)
    .map(([club, { total, count }]) => ({
      club: club as Club,
      avg: total / count,
    }))
    .sort((a, b) => CLUBS.indexOf(a.club) - CLUBS.indexOf(b.club)); // Sortera efter klubblista

  return (
    <SafeAreaProvider>
    <SafeAreaView style={s.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.green} />

      {/* Header */}
      <View style={s.header}>
        <Text style={s.headerTitle}>Slagmätare</Text>
        {(shots.length > 0 || active) && (
          <TouchableOpacity onPress={clearAll}>
            <Text style={s.clearBtn}>Rensa</Text>
          </TouchableOpacity>
        )}
      </View>

      <ScrollView style={s.scroll} contentContainerStyle={s.scrollContent}>

        {/* Aktivt slag */}
        {active && (
          <View style={s.activeCard}>
            <Text style={s.activeLabel}>AKTIVT SLAG</Text>
            <Text style={s.activeClub}>{active.club}</Text>

            <Text style={s.groupLabel}>Riktning</Text>
            <View style={s.btnRow}>
              {DIRECTIONS.map((d) => (
                <TouchableOpacity
                  key={d}
                  style={[s.optBtn, active.direction === d && s.optBtnOn]}
                  onPress={() => setDirection(d)}
                >
                  <Text style={[s.optBtnTxt, active.direction === d && s.optBtnTxtOn]}>
                    {d}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={s.groupLabel}>Skruv</Text>
            <View style={s.btnRow}>
              {CURVES.map((c) => (
                <TouchableOpacity
                  key={c}
                  style={[s.optBtn, active.curve === c && s.optBtnOn]}
                  onPress={() => setCurve(c)}
                >
                  <Text style={[s.optBtnTxt, active.curve === c && s.optBtnTxtOn]}>
                    {c}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={s.hint}>
              Gå till bollen och välj nästa klubba — det avslutar detta slag automatiskt
            </Text>
          </View>
        )}

        {/* Klubbväljare */}
        <View style={s.section}>
          <Text style={s.sectionTitle}>
            {active ? 'Nästa klubba (avslutar nuvarande slag)' : 'Välj klubba för att starta'}
          </Text>
          <View style={s.clubGrid}>
            {CLUBS.map((club) => (
              <TouchableOpacity
                key={club}
                style={[s.clubBtn, loading && s.clubBtnDisabled]}
                onPress={() => !loading && selectClub(club)}
                activeOpacity={0.7}
              >
                <Text style={s.clubBtnTxt}>{club}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Avsluta runden */}
        {active && (
          <TouchableOpacity style={s.finishBtn} onPress={finishRound}>
            <Text style={s.finishBtnTxt}>Avsluta runden</Text>
          </TouchableOpacity>
        )}

        {/* Slaghistorik */}
        {completedShots.length > 0 && (
          <View style={s.section}>
            <Text style={s.sectionTitle}>Slag ({completedShots.length})</Text>
            {[...completedShots].reverse().map((shot) => (
              <View key={shot.id} style={s.shotCard}>
                <View>
                  <Text style={s.shotClub}>{shot.club}</Text>
                  <Text style={s.shotMeta}>
                    {shot.direction ?? '—'} · {shot.curve ?? '—'}
                  </Text>
                </View>
                <Text style={s.shotDist}>{metersToYards(shot.distanceM!)}</Text>
              </View>
            ))}
          </View>
        )}

        {/* Statistik */}
        {avgStats.length > 0 && (
          <View style={s.section}>
            <Text style={s.sectionTitle}>Genomsnittlig längd per klubba</Text>
            {avgStats.map(({ club, avg }) => (
              <View key={club} style={s.shotCard}>
                <Text style={s.shotClub}>{club}</Text>
                <Text style={s.shotDist}>{metersToYards(avg)}</Text>
              </View>
            ))}
          </View>
        )}

      </ScrollView>
    </SafeAreaView>
    </SafeAreaProvider>
  );
}

// --- Colors ---
const COLORS = {
  green: '#1a5c2e',
  greenLight: '#2d7a42',
  greenPale: '#e8f5ed',
  white: '#ffffff',
  gray: '#666',
  grayLight: '#f2f2f2',
  accent: '#f0b429',
};

// --- Styles ---
const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.grayLight },
  scroll: { flex: 1 },
  scrollContent: { paddingBottom: 40 },

  header: {
    backgroundColor: COLORS.green,
    paddingHorizontal: 20,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerTitle: { color: COLORS.white, fontSize: 20, fontWeight: '700' },
  clearBtn: { color: COLORS.accent, fontSize: 15 },

  activeCard: {
    backgroundColor: COLORS.green,
    margin: 16,
    borderRadius: 14,
    padding: 18,
  },
  activeLabel: { color: COLORS.accent, fontSize: 11, fontWeight: '700', letterSpacing: 1 },
  activeClub: { color: COLORS.white, fontSize: 28, fontWeight: '800', marginTop: 4, marginBottom: 14 },

  groupLabel: { color: '#a8d5b5', fontSize: 12, fontWeight: '600', marginBottom: 8 },
  btnRow: { flexDirection: 'row', gap: 8, marginBottom: 14 },
  optBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: '#4a8c5e',
    alignItems: 'center',
  },
  optBtnOn: { backgroundColor: COLORS.accent, borderColor: COLORS.accent },
  optBtnTxt: { color: COLORS.white, fontSize: 13, fontWeight: '600' },
  optBtnTxtOn: { color: '#1a1a1a' },

  hint: { color: '#a8d5b5', fontSize: 12, marginTop: 4, lineHeight: 18 },

  section: { marginHorizontal: 16, marginTop: 16 },
  sectionTitle: { fontSize: 13, fontWeight: '700', color: COLORS.gray, marginBottom: 10, textTransform: 'uppercase', letterSpacing: 0.5 },

  clubGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  clubBtn: {
    backgroundColor: COLORS.white,
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderWidth: 1.5,
    borderColor: COLORS.green,
    minWidth: 80,
    alignItems: 'center',
  },
  clubBtnDisabled: { opacity: 0.5 },
  clubBtnTxt: { color: COLORS.green, fontWeight: '700', fontSize: 14 },

  finishBtn: {
    marginHorizontal: 16,
    marginTop: 16,
    backgroundColor: COLORS.greenLight,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  finishBtnTxt: { color: COLORS.white, fontSize: 16, fontWeight: '700' },

  shotCard: {
    backgroundColor: COLORS.white,
    borderRadius: 10,
    padding: 14,
    marginBottom: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  shotClub: { fontSize: 16, fontWeight: '700', color: '#1a1a1a' },
  shotMeta: { fontSize: 13, color: COLORS.gray, marginTop: 2 },
  shotDist: { fontSize: 16, fontWeight: '800', color: COLORS.green },
});
