import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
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
              tabBarIcon: ({ color, size }) => (
                <Ionicons name="golf-outline" size={size} color={color} />
              ),
            }}
          />
          <Tab.Screen
            name="Statistik"
            component={StatsScreen}
            options={{
              tabBarLabel: 'Statistik',
              tabBarIcon: ({ color, size }) => (
                <Ionicons name="bar-chart-outline" size={size} color={color} />
              ),
            }}
          />
          <Tab.Screen
            name="Inställningar"
            component={SettingsScreen}
            options={{
              tabBarLabel: 'Inställningar',
              tabBarIcon: ({ color, size }) => (
                <Ionicons name="settings-outline" size={size} color={color} />
              ),
            }}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}