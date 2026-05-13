import React, { useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { Club, Shot, Direction } from '../types';
import { formatMeters } from '../utils';
import { styles, COLORS } from '../styles';
import { WEDGES } from '../constants';

interface Stat {
  club: Club;
  avg: number;
  count: number;
  shots: Shot[];
}

interface StatisticsProps {
  avgStats: Stat[];
  onDeleteShot: (id: string) => void;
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

function buildDist(shots: Shot[], key: keyof Shot): { label: string; pct: number }[] | null {
  const withVal = shots.filter((s) => s[key] != null);
  if (withVal.length === 0) return null;
  const counts: Record<string, number> = {};
  for (const s of withVal) {
    const v = String(s[key]);
    counts[v] = (counts[v] || 0) + 1;
  }
  return Object.entries(counts)
    .map(([label, count]) => ({ label, pct: Math.round((count / withVal.length) * 100) }))
    .sort((a, b) => b.pct - a.pct);
}

function buildPowerAvg(shots: Shot[]): { power: string; avg: number }[] | null {
  const withPower = shots.filter((s) => s.swingPower && s.distanceM != null);
  if (withPower.length === 0) return null;
  const groups: Record<string, { total: number; count: number }> = {};
  for (const s of withPower) {
    const p = s.swingPower!;
    if (!groups[p]) groups[p] = { total: 0, count: 0 };
    groups[p].total += s.distanceM!;
    groups[p].count += 1;
  }
  return Object.entries(groups)
    .map(([power, { total, count }]) => ({ power, avg: Math.round(total / count) }))
    .sort((a, b) => parseInt(a.power) - parseInt(b.power));
}

function dataQualityColor(count: number): string {
  if (count <= 3) return '#c0392b';
  if (count <= 6) return '#e67e22';
  return '#27ae60';
}

function DistRow({ label, items }: { label: string; items: { label: string; pct: number }[] }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 6 }}>
      <Text style={{ color: COLORS.gray, fontSize: 11, fontWeight: '700', width: 56, textTransform: 'uppercase' }}>
        {label}
      </Text>
      <Text style={{ color: COLORS.green, fontSize: 12, flex: 1 }}>
        {items.map((i) => `${i.label} ${i.pct}%`).join(' · ')}
      </Text>
    </View>
  );
}

export function Statistics({ avgStats, onDeleteShot }: StatisticsProps) {
  const [expanded, setExpanded] = useState<Club | null>(null);

  if (avgStats.length === 0) return null;

  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Genomsnittlig längd per klubba</Text>
      {avgStats.map(({ club, avg, count, shots }) => {
        const isExpanded = expanded === club;
        const dirSummary = buildDirectionSummary(shots);
        const curveDist = buildDist(shots, 'curve');
        const strikeDist = buildDist(shots, 'strike');
        const powerAvg = WEDGES.has(club) ? buildPowerAvg(shots) : null;

        return (
          <View key={club} style={{ marginBottom: 8 }}>
            {/* Huvudrad */}
            <TouchableOpacity
              style={[styles.shotCard, { marginBottom: 0 }]}
              onPress={() => setExpanded(isExpanded ? null : club)}
              activeOpacity={0.7}
            >
              <View style={{ flex: 1 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                  <Text style={styles.shotClub}>{club}</Text>
                  <View style={{
                    width: 8, height: 8, borderRadius: 4,
                    backgroundColor: dataQualityColor(count),
                  }} />
                </View>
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

            {/* Expanderad sektion */}
            {isExpanded && (
              <View style={{
                backgroundColor: COLORS.greenPale,
                borderBottomLeftRadius: 10,
                borderBottomRightRadius: 10,
                paddingHorizontal: 14,
                paddingTop: 12,
                paddingBottom: 4,
              }}>
                {/* Fördelningsstatistik */}
                {(curveDist || strikeDist || powerAvg) && (
                  <View style={{ marginBottom: 10 }}>
                    {curveDist  && <DistRow label="Bana"  items={curveDist}  />}
                    {strikeDist && <DistRow label="Träff" items={strikeDist} />}
                    {powerAvg && (
                      <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 6 }}>
                        <Text style={{ color: COLORS.gray, fontSize: 11, fontWeight: '700', width: 56, textTransform: 'uppercase' }}>
                          Kraft
                        </Text>
                        <Text style={{ color: COLORS.green, fontSize: 12, flex: 1 }}>
                          {powerAvg.map((p) => `${p.power} → ${p.avg} m`).join(' · ')}
                        </Text>
                      </View>
                    )}
                    <View style={{ height: 1, backgroundColor: '#c8e6d0', marginBottom: 8 }} />
                  </View>
                )}

                {/* Enskilda slag */}
                {[...shots].reverse().map((shot, i) => (
                  <View
                    key={shot.id}
                    style={{
                      paddingVertical: 8,
                      borderBottomWidth: i < shots.length - 1 ? 1 : 0,
                      borderBottomColor: '#c8e6d0',
                      flexDirection: 'row',
                      alignItems: 'center',
                    }}
                  >
                    <View style={{ flex: 1 }}>
                      <Text style={{ color: '#333', fontSize: 13, fontWeight: '600' }}>
                        {[
                          shot.direction ? DIRECTION_LABELS[shot.direction] : null,
                          shot.curve ?? null,
                          shot.strike ?? null,
                          shot.swingPower ?? null,
                        ].filter(Boolean).join(' · ') || '—'}
                      </Text>
                    </View>
                    <Text style={{ color: COLORS.green, fontWeight: '700', fontSize: 14, marginRight: 12 }}>
                      {formatMeters(shot.distanceM!)}
                    </Text>
                    <TouchableOpacity onPress={() => onDeleteShot(shot.id)} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
                      <Text style={{ color: COLORS.gray, fontSize: 16, fontWeight: '700' }}>×</Text>
                    </TouchableOpacity>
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
