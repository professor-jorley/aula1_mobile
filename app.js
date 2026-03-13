import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>📱 Meu Primeiro App</Text>
      <Text style={styles.subtitulo}>Nivelamento 3º Ano - Prof. Jorley</Text>
      
      <View style={styles.card}>
        <Text style={styles.textoCard}>O React Native é produtivo!</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#004a8d', // Cor azul padrão da SEED-PR
    alignItems: 'center',
    justifyContent: 'center',
  },
  titulo: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
  },
  subtitulo: {
    color: '#fff',
    fontSize: 16,
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 10,
  },
  textoCard: {
    color: '#004a8d',
    fontWeight: 'bold',
  },
});