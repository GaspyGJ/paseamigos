import React, { useEffect, useState, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert, Modal, TextInput, Image } from 'react-native';
import MapView, { Marker, Polyline } from 'react-native-maps';
import * as ImagePicker from 'expo-image-picker';
import { Ionicons } from '@expo/vector-icons';
import { LocationService } from '../services/LocationService';
import { StorageService } from '../services/StorageService';
import { useWalk } from '../context/WalkContext';
import { COLORS, MAP_CONFIG } from '../utils/constants';
import { Friend, Settings } from '../types';

const MapScreen: React.FC = () => {
  const { walkState, startWalk, endWalk, addFriend, updatePath } = useWalk();
  const [currentLocation, setCurrentLocation] = useState<{ latitude: number; longitude: number } | null>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [friendName, setFriendName] = useState('');
  const [friendNotes, setFriendNotes] = useState('');
  const [friendPhoto, setFriendPhoto] = useState<string | null>(null);
  const [settings, setSettings] = useState<Settings>({});
  const mapRef = useRef<MapView>(null);

  useEffect(() => {
    const initLocation = async () => {
      const hasPermission = await LocationService.requestPermissions();
      if (!hasPermission) {
        Alert.alert('Permiso requerido', 'Necesitas activar la ubicación para usar el mapa.');
        return;
      }
      const location = await LocationService.getCurrentPosition();
      if (location) setCurrentLocation(location);
    };
    initLocation();

    const loadSettings = async () => {
      const loadedSettings = await StorageService.getSettings();
      setSettings(loadedSettings);
    };
    loadSettings();

    // Always watch location for current position
    const watcher = LocationService.watchPosition((location) => {
      setCurrentLocation(location);
      if (walkState.isWalking) {
        updatePath(location.latitude, location.longitude);
      }
    });
    return () => watcher.remove();
  }, [walkState.isWalking]);

  const handleStartWalk = () => {
    startWalk();
    Alert.alert('Paseo iniciado', '¡Disfruta tu caminata con tu mascota!');
  };

  const handleEndWalk = async () => {
    await endWalk();
    Alert.alert('Paseo terminado', '¡Buen trabajo!');
  };

  const handleAddFriend = () => {
    if (!currentLocation) return;
    setModalVisible(true);
  };

  const handleSaveFriend = () => {
    if (!currentLocation || !friendName.trim()) return;
    const newFriend: Friend = {
      id: Date.now().toString(),
      name: friendName,
      notes: friendNotes,
      photo: friendPhoto || undefined,
      latitude: currentLocation.latitude,
      longitude: currentLocation.longitude,
      timestamp: Date.now(),
    };
    addFriend(newFriend);
    setModalVisible(false);
    setFriendName('');
    setFriendNotes('');
    setFriendPhoto(null);
  };

  const pickImage = async () => {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (permissionResult.granted === false) {
      Alert.alert('Permiso requerido', 'Necesitas permiso para acceder a la galería.');
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.5,
      base64: true,
    });
    if (!result.canceled) {
      setFriendPhoto(result.assets[0].base64 || null);
    }
  };

  const centerMap = () => {
    if (currentLocation && mapRef.current) {
      mapRef.current.animateToRegion({
        ...currentLocation,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      });
    }
  };

  return (
    <View style={styles.container}>
      <MapView
        ref={mapRef}
        style={styles.map}
        initialRegion={currentLocation ? { ...currentLocation, latitudeDelta: 0.01, longitudeDelta: 0.01 } : MAP_CONFIG.initialRegion}
        showsUserLocation={false}
        followsUserLocation={true}
        showsPointsOfInterest={false}
        showsBuildings={false}
        customMapStyle={MAP_CONFIG.customMapStyle}
      >
        {currentLocation && (
          <Marker
            coordinate={currentLocation}
            title="Tú y tu mascota"
          >
            {settings.profilePhoto ? (
              <Image source={{ uri: `data:image/jpeg;base64,${settings.profilePhoto}` }} style={{ width: 30, height: 30, borderRadius: 10, borderWidth: 2, borderColor: COLORS.primary }} />
            ) : (
              <View style={{ alignItems: 'center' }}>
                <Ionicons name="paw" size={30} color={COLORS.primary} />
              </View>
            )}
          </Marker>
        )}
        {walkState.currentRoute && (
          <Polyline
            coordinates={walkState.currentRoute.path}
            strokeColor={MAP_CONFIG.routeColor}
            strokeWidth={5}
          />
        )}
      </MapView>
      <TouchableOpacity style={styles.centerButton} onPress={centerMap}>
        <Ionicons name="locate" size={24} color={COLORS.text} />
      </TouchableOpacity>
      <View style={[styles.controls, !walkState.isWalking && styles.controlsFull]}>
        {!walkState.isWalking ? (
          <TouchableOpacity style={[styles.button, styles.fullWidthButton]} onPress={handleStartWalk}>
            <Ionicons name="play" size={24} color={COLORS.text} />
            <Text style={styles.buttonText}>Comenzar Paseo!</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity style={[styles.button, styles.endButton]} onPress={handleEndWalk}>
            <Ionicons name="stop" size={24} color={COLORS.text} />
            <Text style={styles.buttonText}>Terminar Paseo</Text>
          </TouchableOpacity>
        )}
        <TouchableOpacity style={styles.button} onPress={handleAddFriend}>
          <Ionicons name="heart" size={24} color={COLORS.text} />
          <Text style={styles.buttonText}>Agregar Amigo</Text>
        </TouchableOpacity>
      </View>
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Agregar Nuevo Amigo</Text>
            <TextInput
              style={styles.input}
              placeholder="Nombre del amigo"
              value={friendName}
              onChangeText={setFriendName}
            />
            <TextInput
              style={[styles.input, styles.notesInput]}
              placeholder="Notas (opcional)"
              value={friendNotes}
              onChangeText={setFriendNotes}
              multiline
            />
            <TouchableOpacity style={styles.photoButton} onPress={pickImage}>
              <Ionicons name="camera" size={20} color={COLORS.text} />
              <Text style={styles.buttonText}>Seleccionar Foto</Text>
            </TouchableOpacity>
            {friendPhoto && (
              <Image source={{ uri: `data:image/jpeg;base64,${friendPhoto}` }} style={styles.photoPreview} />
            )}
            <View style={styles.modalButtons}>
              <TouchableOpacity style={styles.cancelButton} onPress={() => setModalVisible(false)}>
                <Text style={styles.buttonText}>Cancelar</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.saveButton} onPress={handleSaveFriend}>
                <Text style={styles.buttonText}>Guardar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  map: { flex: 1 },
  centerButton: {
    position: 'absolute',
    top: 20,
    right: 20,
    backgroundColor: COLORS.primary,
    padding: 15,
    borderRadius: 50,
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  controls: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  controlsFull: {
    justifyContent: 'center',
  },
  button: {
    backgroundColor: COLORS.primary,
    padding: 20,
    borderRadius: 50,
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'column',
  },
  fullWidthButton: {
    width: '100%',
    marginHorizontal: 20,
  },
  endButton: { backgroundColor: COLORS.accent },
  buttonText: { color: COLORS.text, fontWeight: 'bold' },
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalContent: {
    backgroundColor: COLORS.background,
    padding: 20,
    borderRadius: 20,
    width: '80%',
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 15,
    padding: 10,
    width: '100%',
    marginBottom: 10,
    backgroundColor: 'white',
  },
  notesInput: {
    height: 60,
    textAlignVertical: 'top',
  },
  photoButton: {
    backgroundColor: COLORS.secondary,
    padding: 15,
    borderRadius: 50,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  photoPreview: {
    width: 100,
    height: 100,
    borderRadius: 5,
    marginBottom: 10,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  cancelButton: {
    backgroundColor: COLORS.border,
    padding: 15,
    borderRadius: 50,
    flex: 1,
    marginRight: 10,
    alignItems: 'center',
  },
  saveButton: {
    backgroundColor: COLORS.primary,
    padding: 15,
    borderRadius: 50,
    flex: 1,
    alignItems: 'center',
  },
});

export default MapScreen;