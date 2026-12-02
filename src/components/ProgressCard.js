import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function ProgressCard({ progreso, total, completados }) {
  const porcentaje = Math.round((completados / total) * 100);

  return (
    <View style={styles.card}>
      <Text style={styles.titulo}>Progreso de hoy</Text>
      <View style={styles.contenido}>
        <Text style={styles.porcentaje}>{porcentaje}%</Text>
        <View style={styles.barraContenedor}>
          <View style={[styles.barraRelleno, { width: `${porcentaje}%` }]} />
        </View>
        <Text style={styles.detalle}>{completados} de {total} hábitos</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    marginVertical: 12,
  },
  titulo: { fontSize: 16, fontWeight: '600', marginBottom: 12 },
  contenido: { alignItems: 'center', width: '100%' },
  porcentaje: { fontSize: 32, fontWeight: 'bold', color: '#5B3FBF' },
  barraContenedor: {
    width: '100%',
    height: 10,
    backgroundColor: '#E4D9FF',
    borderRadius: 10,
    marginVertical: 10,
    overflow: 'hidden',
  },
  barraRelleno: {
    height: '100%',
    backgroundColor: '#5B3FBF',
    borderRadius: 10,
  },
  detalle: { fontSize: 13, color: '#777' },
});