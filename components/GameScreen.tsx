import React from 'react';
import { Alert, ScrollView, StatusBar, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useGolfShots } from '../hooks/useGolfShots';
import { ActiveShotCard } from '../components/ActiveShotCard';
import { ClubSelector } from '../components/ClubSelector';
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
    selectClub,
    finishShot,
    setDirection,
    setCurve,
    setStrike,
    setSwingPower,
  } = useGolfShots();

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

      <View style={{
        backgroundColor: COLORS.green,
        paddingHorizontal: 20,
        paddingVertical: 14,
        alignItems: 'center',
      }}>
        <Text style={{ color: COLORS.white, fontSize: 20, fontWeight: '700' }}>Slagmätare</Text>
      </View>

      <View style={{ flex: 1 }}>
        {active ? (
          <ActiveShotCard
            active={active}
            loading={loading}
            setDirection={setDirection}
            setCurve={setCurve}
            setStrike={setStrike}
            setSwingPower={setSwingPower}
            finishShot={finishShot}
          />
        ) : (
          <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingBottom: 40 }}>
            <ClubSelector active={active} loading={loading} selectClub={handleSelectClub} />
          </ScrollView>
        )}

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
