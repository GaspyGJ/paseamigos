import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { Route, RoutesStackParamList } from '../types';
import { useWalk } from '../context/WalkContext';
import { COLORS } from '../utils/constants';
import { Ionicons } from '@expo/vector-icons';

const RoutesScreen: React.FC = () => {
  const [routes, setRoutes] = useState<Route[]>([]);
  const navigation = useNavigation<StackNavigationProp<RoutesStackParamList>>();
  const { savedRoutes } = useWalk();

  useEffect(() => {
    setRoutes(savedRoutes);
  }, [savedRoutes]);

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleString();
  };

  const handleRoutePress = (route: Route) => {
    navigation.navigate('RouteMap', { selectedRoute: route });
  };

  const renderRoute = ({ item }: { item: Route }) => (
    <TouchableOpacity style={styles.card} onPress={() => handleRoutePress(item)}>
      <View style={styles.header}>
        <Ionicons name="walk" size={24} color={COLORS.primary} />
        <Text style={styles.date}>{formatDate(item.startTime)}</Text>
      </View>
      <Text style={styles.details}>
        Duración: {item.endTime ? Math.round((item.endTime - item.startTime) / 1000 / 60) : 0} min
      </Text>
      <Text style={styles.details}>Puntos: {item.path.length}</Text>
      <Text style={styles.details}>Amigos encontrados: {item.friends.length}</Text>
      <Text style={styles.details}>Puntos de interés: {item.pointsOfInterest.length}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mis Rutas</Text>
      {routes.length === 0 ? (
        <Text style={styles.empty}>No tienes rutas registradas aún. ¡Inicia un paseo en el mapa!</Text>
      ) : (
        <FlatList
          data={routes}
          keyExtractor={(item) => item.id}
          renderItem={renderRoute}
          contentContainerStyle={styles.list}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  title: { fontSize: 24, color: COLORS.text, textAlign: 'center', margin: 20, fontWeight: 'bold' },
  empty: { textAlign: 'center', color: COLORS.text, fontSize: 16, marginTop: 50 },
  list: { padding: 10 },
  card: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 20,
    marginBottom: 15,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  header: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  date: { fontSize: 16, fontWeight: 'bold', color: COLORS.text, marginLeft: 10 },
  details: { fontSize: 14, color: COLORS.text, marginVertical: 2 },
});

export default RoutesScreen;