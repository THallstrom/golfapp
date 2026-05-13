import React, { useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { Club, Shot, Direction } from '../types';
import { formatMeters } from '../utils';
import { styles, COLORS } from '../styles';

interface Stat {
  club: Club;
  avg: number;
  count: number;
  shots: Shot[];
}

interface StatisticsProps {
  avgStats: Stat[];
}

const DIRECTION_LABELS: Record<Direction, string> = {
  vänster: 'Vänster',
  rakt: 'Rakt',
  höger: 'Höger',
};

function buildDirectionSummary(shots: Shot[]): string | null {
  const withDir = shots.filter((s) => s.direction);
  if (withDir.length === 0) return null;

  const counts: Record<Direction, number> = { vänster: 0, rakt: 0, höger: 0 };
  for (const s of withDir) counts[s.direction!]++;

  return (['rakt', 'höger', 'vänster'] as Direction[])
    .filter((d) => counts[d] > 0)
    .map((d) => `${DIRECTION_LABELS[d]} ${Math.round((counts[d] / withDir.length) * 100)}%`)
    .join(' · ');
}

export function Statistics({ avgStats }: StatisticsProps) {
  const [expanded, setExpanded] = useState<Club | null>(null);

  if (avgStats.length === 0) return null;

  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Genomsnittlig längd per klubba</Text>
      {avgStats.map(({ club, avg, count, shots }) => {
        const isExpanded = expanded === club;
        const dirSummary = buildDirectionSummary(shots);

        return (
          <View key={club} style={{ marginBottom: 8 }}>
            <TouchableOpacity
              style={[styles.shotCard, { marginBottom: 0 }]}
              onPress={() => setExpanded(isExpanded ? null : club)}
              activeOpacity={0.7}
            >
              <View style={{ flex: 1 }}>
                <Text style={styles.shotClub}>{club}</Text>
                <Text style={styles.shotMeta}>{count} slag</Text>
                {dirSummary && (
                  <Text style={[styles.shotMeta, { marginTop: 2, color: COLORS.greenLight }]}>
                    {dirSummary}
                  </Text>
                )}
              </View>
              <View style={{ alignItems: 'flex-end' }}>
                <Text style={styles.shotDist}>{formatMeters(avg)}</Text>
                <Text style={{ color: COLORS.gray, fontSize: 12, marginTop: 6 }}>
                  {isExpanded ? '▲' : '▼'}
                </Text>
              </View>
            </TouchableOpacity>

            {isExpanded && (
              <View style={{
                backgroundColor: COLORS.greenPale,
                borderBottomLeftRadius: 10,
                borderBottomRightRadius: 10,
                paddingHorizontal: 14,
                paddingVertical: 4,
              }}>
                {[...shots].reverse().map((shot, i) => (
                  <View
                    key={shot.id}
                    style={{
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      paddingVertical: 8,
                      borderBottomWidth: i < shots.length - 1 ? 1 : 0,
                      borderBottomColor: '#c8e6d0',
                    }}
                  >
                    <Text style={{ color: COLORS.gray, fontSize: 14 }}>
                      {shot.direction ? DIRECTION_LABELS[shot.direction] : '—'}
                    </Text>
                    <Text style={{ color: COLORS.green, fontWeight: '700', fontSize: 14 }}>
                      {formatMeters(shot.distanceM!)}
                    </Text>
                  </View>
                ))}
              </View>
            )}
          </View>
        );
      })}
    </View>
  );
}
