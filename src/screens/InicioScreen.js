import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import ProgressCard from '../components/ProgressCard';
import MoodSelector from '../components/MoodSelector';
import HabitCard from '../components/HabitCard';

export default function InicioScreen() {
  const [mood, setMood] = useState('bien');

  const [habitos, setHabitos] = useState([
    { id: 1, nombre: 'Tomar agua', icono: '💧', progreso: '8 vasos', completado: false },
    { id: 2, nombre: 'Caminar', icono: '🏃', progreso: '20 minutos', completado: true },
    { id: 3, nombre: 'Dormir bien', icono: '🌙', progreso: '8 horas', completado: false },
  ]);

  const toggleHabito = (id) => {
    setHabitos((prev) =>
      prev.map((h) => (h.id === id ? { ...h, completado: !h.completado } : h))
    );
  };

  const completados = habitos.filter((h) => h.completado).length;

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.titulo}>Wellness 🌿</Text>
      <Text style={styles.saludo}>Hola, Ivanna 👋</Text>
      <Text style={styles.pregunta}>¿Cómo te sientes hoy?</Text>

      <MoodSelector mood={mood} onSelect={setMood} />

      <ProgressCard total={habitos.length} completados={completados} />

      <Text style={styles.subtitulo}>Hábitos de hoy</Text>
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
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 60, backgroundColor: '#F5F0FF' },
  titulo: { fontSize: 24, fontWeight: 'bold' },
  saludo: { fontSize: 18, marginTop: 8 },
  pregunta: { fontSize: 15, color: '#555', marginTop: 4, marginBottom: 4 },
  subtitulo: { fontSize: 16, fontWeight: '600', marginTop: 16, marginBottom: 8 },
});