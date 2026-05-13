import React from 'react';
import { Text, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { GameScreen } from './components/GameScreen';
import { StatsScreen } from './components/StatsScreen';
import { SettingsScreen } from './components/SettingsScreen';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={{
            tabBarActiveTintColor: '#f0b429',
            tabBarInactiveTintColor: '#666',
            tabBarStyle: {
              backgroundColor: '#ffffff',
              borderTopColor: '#1a5c2e',
              borderTopWidth: 1,
            },
            headerShown: false,
          }}
        >
          <Tab.Screen
            name="Spela"
            component={GameScreen}
            options={{
              tabBarLabel: 'Spela',
            }}
          />
          <Tab.Screen
            name="Statistik"
            component={StatsScreen}
            options={{
              tabBarLabel: 'Statistik',
            }}
          />
          <Tab.Screen
            name="Inställningar"
            component={SettingsScreen}
            options={{
              tabBarLabel: 'Inställningar',
            }}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}