import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { WalkProvider } from './src/context/WalkContext';
import MapScreen from './src/screens/MapScreen';
import FriendsScreen from './src/screens/FriendsScreen';
import RoutesScreen from './src/screens/RoutesScreen';
import RouteMapScreen from './src/screens/RouteMapScreen';
import SettingsScreen from './src/screens/SettingsScreen';
import { COLORS } from './src/utils/constants';
import { RoutesStackParamList } from './src/types';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator<RoutesStackParamList>();

function RoutesStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Rutas" component={RoutesScreen} options={{ headerShown: false }} />
      <Stack.Screen name="RouteMap" component={RouteMapScreen} options={{ title: 'Mapa de Ruta' }} />
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <WalkProvider>
      <NavigationContainer>
        <StatusBar style="auto" />
        <Tab.Navigator
          screenOptions={{
            tabBarActiveTintColor: COLORS.primary,
            tabBarInactiveTintColor: COLORS.text,
            tabBarStyle: { backgroundColor: COLORS.background },
          }}
        >
          <Tab.Screen
            name="Mapa"
            component={MapScreen}
            options={{
              tabBarIcon: ({ color, size }) => (
                <Ionicons name="map" color={color} size={size} />
              ),
            }}
          />
          <Tab.Screen
            name="Amistades"
            component={FriendsScreen}
            options={{
              tabBarIcon: ({ color, size }) => (
                <Ionicons name="heart" color={color} size={size} />
              ),
            }}
          />
          <Tab.Screen
            name="Rutas"
            component={RoutesStack}
            options={{
              tabBarIcon: ({ color, size }) => (
                <Ionicons name="walk" color={color} size={size} />
              ),
            }}
          />
          <Tab.Screen
            name="Configuración"
            component={SettingsScreen}
            options={{
              tabBarIcon: ({ color, size }) => (
                <Ionicons name="settings" color={color} size={size} />
              ),
            }}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </WalkProvider>
  );
}
