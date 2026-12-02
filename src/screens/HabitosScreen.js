import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import HabitCard from '../components/HabitCard';

export default function HabitosScreen() {
  const [habitos, setHabitos] = useState([
    { id: 1, nombre: 'Tomar agua', icono: '💧', progreso: '8 vasos', completado: false },
    { id: 2, nombre: 'Caminar', icono: '🏃', progreso: '20 minutos', completado: true },
    { id: 3, nombre: 'Meditar', icono: '🧘', progreso: '10 minutos', completado: false },
    { id: 4, nombre: 'Dormir bien', icono: '🌙', progreso: '8 horas', completado: false },
  ]);

  const toggleHabito = (id) => {
    setHabitos((prev) =>
      prev.map((h) =>
        h.id === id ? { ...h, completado: !h.completado } : h
      )
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Mis hábitos</Text>
      <Text style={styles.subtitulo}>Tu rutina de hoy 🌱</Text>

      <ScrollView>
        {habitos.map((h) => (
          <HabitCard
            key={h.id}
            nombre={h.nombre}
            icono={h.icono}
            progreso={h.progreso}
            completado={h.completado}
            onToggle={() => toggleHabito(h.id)}
          />
        ))}
      </ScrollView>

      <TouchableOpacity style={styles.agregarBtn}>
        <Text style={styles.agregarTexto}>+ Agregar hábito</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 60, backgroundColor: '#F5F0FF' },
  titulo: { fontSize: 24, fontWeight: 'bold' },
  subtitulo: { fontSize: 15, color: '#777', marginBottom: 16 },
  agregarBtn: {
    backgroundColor: '#E4D9FF',
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
  },
  agregarTexto: { color: '#5B3FBF', fontWeight: '600' },
});