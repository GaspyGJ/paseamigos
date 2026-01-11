import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert, Image } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { StorageService } from '../services/StorageService';
import { COLORS } from '../utils/constants';
import { Settings } from '../types';
import { Ionicons } from '@expo/vector-icons';

const SettingsScreen: React.FC = () => {
  const [settings, setSettings] = useState<Settings>({});

  useEffect(() => {
    const loadSettings = async () => {
      const loadedSettings = await StorageService.getSettings();
      setSettings(loadedSettings);
    };
    loadSettings();
  }, []);

  const pickPetPhoto = async () => {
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
      const newSettings = { ...settings, profilePhoto: result.assets[0].base64 };
      setSettings(newSettings);
      await StorageService.saveSettings(newSettings);
      Alert.alert('Foto guardada', 'Tu foto de perfil ha sido guardada.');
    }
  };

  const handleResetData = () => {
    Alert.alert(
      'Resetear Datos',
      '¿Estás seguro de que quieres borrar todos los datos?',
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Resetear', onPress: () => StorageService.resetData() },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Configuración</Text>
      
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Foto de Perfil</Text>
        {settings.profilePhoto && (
          <Image source={{ uri: `data:image/jpeg;base64,${settings.profilePhoto}` }} style={styles.petPhoto} />
        )}
        <TouchableOpacity style={styles.button} onPress={pickPetPhoto}>
          <Ionicons name="camera" size={20} color="white" />
          <Text style={styles.buttonText}>Seleccionar Foto</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={[styles.button, styles.resetButton]} onPress={handleResetData}>
        <Text style={styles.buttonText}>Resetear Datos</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: COLORS.background },
  title: { fontSize: 24, color: COLORS.text, marginBottom: 20, textAlign: 'center' },
  section: { marginBottom: 30, alignItems: 'center' },
  sectionTitle: { fontSize: 18, color: COLORS.text, marginBottom: 10 },
  petPhoto: { width: 100, height: 100, borderRadius: 50, marginBottom: 10 },
  button: {
    backgroundColor: COLORS.primary,
    padding: 20,
    borderRadius: 50,
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  resetButton: { backgroundColor: COLORS.accent },
  buttonText: { color: 'white', fontWeight: 'bold', marginLeft: 10 },
});

export default SettingsScreen;