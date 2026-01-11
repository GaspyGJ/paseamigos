import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, Image } from 'react-native';
import { Friend } from '../types';
import { useWalk } from '../context/WalkContext';
import { COLORS } from '../utils/constants';
import { Ionicons } from '@expo/vector-icons';

const FriendsScreen: React.FC = () => {
  const [friends, setFriends] = useState<Friend[]>([]);
  const { savedFriends } = useWalk();

  useEffect(() => {
    setFriends(savedFriends);
  }, [savedFriends]);

  const renderFriend = ({ item }: { item: Friend }) => (
    <View style={styles.card}>
      {item.photo && (
        <Image source={{ uri: `data:image/jpeg;base64,${item.photo}` }} style={styles.photo} />
      )}
      <View style={styles.info}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.notes}>{item.notes}</Text>
        <Text style={styles.location}>
          <Ionicons name="location" size={14} /> Lat: {item.latitude.toFixed(4)}, Lon: {item.longitude.toFixed(4)}
        </Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mis Amistades</Text>
      {friends.length === 0 ? (
        <Text style={styles.empty}>No tienes amistades registradas aún. ¡Ve al mapa y agrega algunas!</Text>
      ) : (
        <FlatList
          data={friends}
          keyExtractor={(item) => item.id}
          renderItem={renderFriend}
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
    flexDirection: 'row',
    alignItems: 'center',
  },
  photo: { width: 60, height: 60, borderRadius: 30, marginRight: 15 },
  info: { flex: 1 },
  name: { fontSize: 18, fontWeight: 'bold', color: COLORS.text },
  notes: { fontSize: 14, color: COLORS.text, marginVertical: 5 },
  location: { fontSize: 12, color: COLORS.secondary },
});

export default FriendsScreen;