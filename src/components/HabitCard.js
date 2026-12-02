import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function HabitCard({ nombre, icono, progreso, completado, onToggle }) {
  return (
    <View style={styles.card}>
      <View style={styles.left}>
        <Text style={styles.icono}>{icono}</Text>
        <View>
          <Text style={styles.nombre}>{nombre}</Text>
          <Text style={styles.progreso}>{progreso}</Text>
        </View>
      </View>

      <TouchableOpacity onPress={onToggle}>
        <Text style={styles.check}>{completado ? '✅' : '⭕'}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginVertical: 6,
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  icono: { fontSize: 24 },
  nombre: { fontSize: 16, fontWeight: '600' },
  progreso: { fontSize: 13, color: '#777' },
  check: { fontSize: 22 },
});