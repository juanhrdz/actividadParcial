import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

export default function ProfileHeader({ nombre, foto }) {
  return (
    <View style={styles.container}>
      {foto ? (
        <Image source={{ uri: foto }} style={styles.avatar} />
      ) : (
        <View style={styles.avatarPlaceholder}>
          <Text style={styles.avatarTexto}>{nombre.charAt(0)}</Text>
        </View>
      )}
      <Text style={styles.nombre}>{nombre}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', marginBottom: 16 },
  avatar: { width: 90, height: 90, borderRadius: 45, marginBottom: 10 },
  avatarPlaceholder: {
    width: 90, height: 90, borderRadius: 45,
    backgroundColor: '#E4D9FF',
    justifyContent: 'center', alignItems: 'center',
    marginBottom: 10,
  },
  avatarTexto: { fontSize: 32, fontWeight: 'bold', color: '#5B3FBF' },
  nombre: { fontSize: 20, fontWeight: 'bold' },
});