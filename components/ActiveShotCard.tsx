import React from 'react';
import { ActivityIndicator, Text, TouchableOpacity, View } from 'react-native';
import { Shot, Direction, Curve, Strike, SwingPower } from '../types';
import { DIRECTIONS, CURVES, WEDGES, SWING_POWERS } from '../constants';
import { styles, COLORS } from '../styles';

interface StrikeBtnProps {
  label: string;
  sub: string;
  value: Strike;
  active: Strike | undefined;
  onPress: (s: Strike) => void;
}

function StrikeBtn({ label, sub, value, active, onPress }: StrikeBtnProps) {
  const on = active === value;
  return (
    <TouchableOpacity
      onPress={() => onPress(value)}
      style={[styles.optBtn, on && styles.optBtnOn, { flex: 1, paddingVertical: 6, paddingHorizontal: 4 }]}
    >
      <Text style={[styles.optBtnTxt, on && styles.optBtnTxtOn, { fontSize: 12 }]}>{label}</Text>
      <Text style={{ fontSize: 9, color: on ? '#1a1a1a' : '#a8d5b5', textAlign: 'center' }}>{sub}</Text>
    </TouchableOpacity>
  );
}

interface ActiveShotCardProps {
  active: Shot;
  loading: boolean;
  setDirection: (d: Direction) => void;
  setCurve: (c: Curve) => void;
  setStrike: (s: Strike) => void;
  setSwingPower: (p: SwingPower) => void;
  finishShot: () => void;
}

export function ActiveShotCard({ active, loading, setDirection, setCurve, setStrike, setSwingPower, finishShot }: ActiveShotCardProps) {
  return (
    <View style={[styles.activeCard, { flex: 1, margin: 16, justifyContent: 'space-between' }]}>
      <View>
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

        <Text style={styles.groupLabel}>Bollbana</Text>
        <View style={{ flexDirection: 'row', gap: 6 }}>
          {CURVES.map((c) => {
            const on = active.curve === c.value;
            return (
              <TouchableOpacity
                key={c.value}
                style={[styles.optBtn, on && styles.optBtnOn, { flex: 1, paddingVertical: 8, paddingHorizontal: 2 }]}
                onPress={() => setCurve(c.value)}
              >
                <Text style={{ fontSize: 18, textAlign: 'center', color: on ? '#1a1a1a' : COLORS.white }}>
                  {c.arrow}
                </Text>
                <Text style={[styles.optBtnTxt, on && styles.optBtnTxtOn, { fontSize: 11 }]}>{c.label}</Text>
                <Text style={{ fontSize: 9, color: on ? '#1a1a1a' : '#a8d5b5', textAlign: 'center' }}>{c.desc}</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <Text style={styles.groupLabel}>Träff</Text>
        <View style={{ flexDirection: 'row', gap: 6 }}>
          <StrikeBtn label="Sweet" sub="Centralt" value="sweet" active={active.strike} onPress={setStrike} />
          <StrikeBtn label="Topp" sub="Tunn träff" value="topp" active={active.strike} onPress={setStrike} />
          <StrikeBtn label="Duff" sub="Fet träff" value="duff" active={active.strike} onPress={setStrike} />
          <StrikeBtn label="Tå" sub="Yttre kant" value="tå" active={active.strike} onPress={setStrike} />
        </View>

        {WEDGES.has(active.club) && (
          <>
            <Text style={styles.groupLabel}>Kraft</Text>
            <View style={{ flexDirection: 'row', gap: 6 }}>
              {SWING_POWERS.map((p) => {
                const on = active.swingPower === p;
                return (
                  <TouchableOpacity
                    key={p}
                    style={[styles.optBtn, on && styles.optBtnOn, { flex: 1, paddingVertical: 10 }]}
                    onPress={() => setSwingPower(p)}
                  >
                    <Text style={[styles.optBtnTxt, on && styles.optBtnTxtOn]}>{p}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </>
        )}

        <Text style={styles.hint}>
          Startposition registrerad — gå till bollen och tryck "Avsluta slag"
        </Text>
      </View>

      <View>
        <TouchableOpacity
          style={{
            backgroundColor: COLORS.accent,
            borderRadius: 12,
            paddingVertical: 18,
            alignItems: 'center',
            marginBottom: 10,
            opacity: loading ? 0.6 : 1,
          }}
          onPress={finishShot}
          disabled={loading}
        >
          {loading
            ? <ActivityIndicator color="#1a1a1a" />
            : <Text style={{ color: '#1a1a1a', fontSize: 18, fontWeight: '800' }}>Avsluta slag</Text>
          }
        </TouchableOpacity>

      </View>
    </View>
  );
}
