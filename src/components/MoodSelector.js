import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const OPCIONES = [
  { valor: 'bien', emoji: '😊', label: 'Bien' },
  { valor: 'normal', emoji: '😐', label: 'Normal' },
  { valor: 'cansada', emoji: '😔', label: 'Cansada' },
];

export default function MoodSelector({ mood, onSelect }) {
  return (
    <View style={styles.container}>
      {OPCIONES.map((op) => (
        <TouchableOpacity
          key={op.valor}
          style={[styles.opcion, mood === op.valor && styles.opcionActiva]}
          onPress={() => onSelect(op.valor)}
        >
          <Text style={styles.emoji}>{op.emoji}</Text>
          <Text style={styles.label}>{op.label}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    marginVertical: 12,
  },
  opcion: {
    alignItems: 'center',
    padding: 12,
    borderRadius: 12,
    backgroundColor: '#fff',
    flex: 1,
    marginHorizontal: 4,
  },
  opcionActiva: {
    backgroundColor: '#DCEBFF',
    borderWidth: 1,
    borderColor: '#5B9BFF',
  },
  emoji: { fontSize: 26 },
  label: { fontSize: 12, color: '#555', marginTop: 4 },
});