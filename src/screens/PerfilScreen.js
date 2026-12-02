import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import ProfileHeader from '../components/ProfileHeader';
import ProgressCard from '../components/ProgressCard';

export default function PerfilScreen() {
  const [meta, setMeta] = useState([
    { id: 1, nombre: 'Tomar agua', hecho: true },
    { id: 2, nombre: 'Actividad física', hecho: false },
    { id: 3, nombre: 'Dormir 8 horas', hecho: false },
  ]);

  const toggleMeta = (id) => {
    setMeta((prev) =>
      prev.map((m) => (m.id === id ? { ...m, hecho: !m.hecho } : m))
    );
  };

  const completados = meta.filter((m) => m.hecho).length;

  return (
    <ScrollView style={styles.container}>
      <ProfileHeader nombre="Ivanna" />

      <ProgressCard total={meta.length} completados={completados} />

      <Text style={styles.subtitulo}>Meta diaria</Text>
      {meta.map((m) => (
        <TouchableOpacity
          key={m.id}
          style={styles.metaItem}
          onPress={() => toggleMeta(m.id)}
        >
          <Text style={styles.metaTexto}>{m.nombre}</Text>
          <Text style={styles.metaCheck}>{m.hecho ? '✅' : '⭕'}</Text>
        </TouchableOpacity>
      ))}

      <TouchableOpacity style={styles.configBtn}>
        <Text style={styles.configTexto}>⚙️  Configuración</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 60, backgroundColor: '#F5F0FF' },
  subtitulo: { fontSize: 16, fontWeight: '600', marginTop: 16, marginBottom: 8 },
  metaItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 14,
    marginVertical: 5,
  },
  metaTexto: { fontSize: 15 },
  metaCheck: { fontSize: 18 },
  configBtn: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginTop: 16,
    marginBottom: 30,
  },
  configTexto: { fontSize: 15, fontWeight: '500' },
});