import React from 'react';
import { View, StyleSheet, Image } from 'react-native';
import MapView, { Marker, Polyline } from 'react-native-maps';
import { RouteProp } from '@react-navigation/native';
import { Friend,  RoutesStackParamList } from '../types';
import { COLORS, MAP_CONFIG } from '../utils/constants';
import { Ionicons } from '@expo/vector-icons';

const RouteMapScreen: React.FC<{ route: RouteProp<RoutesStackParamList, 'RouteMap'> }> = ({ route }) => {
  const { selectedRoute } = route.params;

  const initialRegion = selectedRoute.path.length > 0
    ? {
        latitude: selectedRoute.path[0].latitude,
        longitude: selectedRoute.path[0].longitude,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      }
    : MAP_CONFIG.initialRegion;

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        initialRegion={initialRegion}
        showsPointsOfInterest={false}
        showsBuildings={false}
        customMapStyle={MAP_CONFIG.customMapStyle}
      >
        {selectedRoute.path.length > 0 && (
          <Polyline
            coordinates={selectedRoute.path}
            strokeColor={MAP_CONFIG.routeColor}
            strokeWidth={5}
          />
        )}
        {selectedRoute.friends.map((friend:Friend) => (
          <Marker
            key={friend.id}
            coordinate={{ latitude: friend.latitude, longitude: friend.longitude }}
            title={friend.name}
            description={friend.notes}
          >
            <View style={{ alignItems: 'center' }}>
              {friend.photo ? (
                  <Image source={{ uri: `data:image/jpeg;base64,${friend.photo}` }} style={{ width: 30, height: 30, borderRadius: 10, borderWidth: 2, borderColor: COLORS.primary }} />
                ) : (
                   <Ionicons name="heart" size={25} color={COLORS.accent} />
                )}
            </View>
          </Marker>
        ))}
        {selectedRoute.pointsOfInterest.map((poi:any) => (
          <Marker
            key={poi.id}
            coordinate={{ latitude: poi.latitude, longitude: poi.longitude }}
            title={poi.name}
          >
            <View style={{ alignItems: 'center' }}>
              <Ionicons name="flag" size={25} color={COLORS.secondary} />
            </View>
          </Marker>
        ))}
      </MapView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  map: { flex: 1 },
});

export default RouteMapScreen;