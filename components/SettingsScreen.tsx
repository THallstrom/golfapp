import React, { useState, useEffect } from 'react';
import { Modal, ScrollView, StatusBar, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Club } from '../types';
import { CLUBS } from '../constants';
import { COLORS, styles } from '../styles';

const SETTINGS_KEY = 'golf_club_settings';

export function SettingsScreen() {
  const [selectedClubs, setSelectedClubs] = useState<Set<Club>>(new Set(CLUBS));
  const [showSaved, setShowSaved] = useState(false);

  useEffect(() => {
    loadSettings();
  }, []);

  async function loadSettings() {
    try {
      const stored = await AsyncStorage.getItem(SETTINGS_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          setSelectedClubs(new Set(parsed as Club[]));
        }
      }
    } catch (error) {
      console.error('Error loading club settings:', error);
    }
  }

  async function saveSettings() {
    try {
      const clubsArray = Array.from(selectedClubs);
      await AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(clubsArray));
      setShowSaved(true);
    } catch (error) {
      console.error('Error saving club settings:', error);
    }
  }

  function toggleClub(club: Club) {
    const newSelected = new Set(selectedClubs);
    if (newSelected.has(club)) {
      newSelected.delete(club);
    } else {
      newSelected.add(club);
    }
    setSelectedClubs(newSelected);
  }

  function selectAll() {
    setSelectedClubs(new Set(CLUBS));
  }

  function selectNone() {
    setSelectedClubs(new Set());
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.grayLight }}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.green} />

      {/* Header */}
      <View style={{
        backgroundColor: COLORS.green,
        paddingHorizontal: 20,
        paddingVertical: 14,
        alignItems: 'center',
      }}>
        <Text style={{ color: COLORS.white, fontSize: 20, fontWeight: '700' }}>Klubbval</Text>
      </View>

      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingBottom: 40 }}>

        {/* Info */}
        <View style={{ marginHorizontal: 16, marginTop: 16 }}>
          <Text style={{
            fontSize: 14,
            color: COLORS.gray,
            textAlign: 'center',
            marginBottom: 16,
            lineHeight: 20,
          }}>
            Välj vilka klubbor som ska vara tillgängliga i din bag. Endast valda klubbor visas när du spelar.
          </Text>
        </View>

        {/* Quick select buttons */}
        <View style={{ marginHorizontal: 16, marginBottom: 16 }}>
          <View style={{ flexDirection: 'row', gap: 12 }}>
            <TouchableOpacity
              style={{
                flex: 1,
                backgroundColor: COLORS.green,
                borderRadius: 8,
                paddingVertical: 12,
                alignItems: 'center',
              }}
              onPress={selectAll}
            >
              <Text style={{ color: COLORS.white, fontWeight: '600' }}>Alla</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                flex: 1,
                backgroundColor: COLORS.gray,
                borderRadius: 8,
                paddingVertical: 12,
                alignItems: 'center',
              }}
              onPress={selectNone}
            >
              <Text style={{ color: COLORS.white, fontWeight: '600' }}>Inga</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Club selection */}
        <View style={{ marginHorizontal: 16 }}>
          <Text style={{
            fontSize: 16,
            fontWeight: '700',
            color: COLORS.gray,
            marginBottom: 12,
            textAlign: 'center',
          }}>
            Tillgängliga klubbor ({selectedClubs.size} valda)
          </Text>

          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
            {CLUBS.map((club) => (
              <TouchableOpacity
                key={club}
                style={{
                  backgroundColor: selectedClubs.has(club) ? COLORS.green : COLORS.white,
                  borderRadius: 8,
                  paddingVertical: 10,
                  paddingHorizontal: 14,
                  borderWidth: 1.5,
                  borderColor: selectedClubs.has(club) ? COLORS.green : COLORS.gray,
                  minWidth: 70,
                  alignItems: 'center',
                }}
                onPress={() => toggleClub(club)}
              >
                <Text style={{
                  color: selectedClubs.has(club) ? COLORS.white : COLORS.green,
                  fontWeight: '600',
                  fontSize: 14,
                }}>
                  {club}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Save button */}
        <View style={{ marginHorizontal: 16, marginTop: 24 }}>
          <TouchableOpacity
            style={{
              backgroundColor: COLORS.accent,
              borderRadius: 12,
              paddingVertical: 16,
              alignItems: 'center',
            }}
            onPress={saveSettings}
          >
            <Text style={{ color: '#1a1a1a', fontSize: 16, fontWeight: '700' }}>
              Spara inställningar
            </Text>
          </TouchableOpacity>
        </View>

      </ScrollView>
      <Modal visible={showSaved} transparent animationType="fade">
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
              Sparat!
            </Text>
            <Text style={{ fontSize: 14, color: COLORS.gray, lineHeight: 20, marginBottom: 24 }}>
              Dina klubbval har sparats och visas nästa gång du spelar.
            </Text>
            <TouchableOpacity
              style={{
                borderRadius: 10,
                paddingVertical: 13,
                alignItems: 'center',
                backgroundColor: COLORS.green,
              }}
              onPress={() => setShowSaved(false)}
            >
              <Text style={{ color: COLORS.white, fontWeight: '700', fontSize: 15 }}>OK</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}