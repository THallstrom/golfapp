import React from 'react';
import { Alert, ScrollView, StatusBar, TouchableOpacity, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useGolfShots } from '../hooks/useGolfShots';
import { ActiveShotCard } from '../components/ActiveShotCard';
import { ClubSelector } from '../components/ClubSelector';
import { ShotHistory } from '../components/ShotHistory';
import { ShotConfirmToast } from '../components/ShotConfirmToast';
import { COLORS } from '../styles';
import { Club } from '../types';

export function GameScreen() {
  const {
    active,
    lastCompleted,
    dismissLastCompleted,
    hasGps,
    loading,
    completedShots,
    selectClub,
    setDirection,
    cancelShot,
    finishRound,
    clearAll,
  } = useGolfShots();

  async function handleClearAll() {
    Alert.alert('Rensa alla slag?', 'Det går inte att ångra.', [
      { text: 'Avbryt', style: 'cancel' },
      {
        text: 'Rensa',
        style: 'destructive',
        onPress: clearAll,
      },
    ]);
  }

  async function handleSelectClub(club: Club) {
    if (!hasGps) {
      Alert.alert('GPS saknas', 'Tillåt platstjänster för att mäta avstånd.');
      return;
    }
    await selectClub(club);
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.grayLight }}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.green} />

      {/* Header */}
      <View style={{
        backgroundColor: COLORS.green,
        paddingHorizontal: 20,
        paddingVertical: 14,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
        <Text style={{ color: COLORS.white, fontSize: 20, fontWeight: '700' }}>Slagmätare</Text>
        {(completedShots.length > 0 || active) && (
          <TouchableOpacity onPress={handleClearAll}>
            <Text style={{ color: COLORS.accent, fontSize: 15 }}>Rensa</Text>
          </TouchableOpacity>
        )}
      </View>

      <View style={{ flex: 1 }}>
        <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingBottom: 40 }}>

          {/* Aktivt slag */}
          {active && (
            <ActiveShotCard
              active={active}
              setDirection={setDirection}
              cancelShot={cancelShot}
              finishRound={finishRound}
            />
          )}

          {/* Klubbväljare */}
          <ClubSelector active={active} loading={loading} selectClub={handleSelectClub} />

          {/* Slaghistorik */}
          <ShotHistory completedShots={completedShots} />

        </ScrollView>

        {/* Toast-bekräftelse för senaste slag */}
        {lastCompleted && (
          <ShotConfirmToast
            key={lastCompleted.id}
            shot={lastCompleted}
            onDismiss={dismissLastCompleted}
          />
        )}
      </View>
    </SafeAreaView>
  );
}
