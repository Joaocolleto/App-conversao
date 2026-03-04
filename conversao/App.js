import { useState } from 'react';
import { StyleSheet, Text, View, Button, TextInput } from 'react-native';

export default function App() {

  const [celsius,setCelsius] = useState('');
  const [resultado, setResultado] = useState('');
  
  function calcular() {
  var calculo = (celsius * 1.8) + 32
  setResultado(calculo.toFixed(1))

}

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Aplicativo de Conversão</Text>
      
      <TextInput style={styles.graus}
      
      placeholder='0,0 º'
      value={celsius}
      onChangeText={setCelsius}
      />

      <Button
      title='Converter para Fahrenheit'
      onPress={calcular}
      />

      <Text>{resultado}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f4f8',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },

  titulo: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#1a202c',
    marginBottom: 32,
  },

  graus: {
    width: '80%',
    borderWidth: 1,
    borderColor: '#cbd5e0',
    borderRadius: 8,
    padding: 12,
    fontSize: 18,
    textAlign: 'center',
    backgroundColor: '#ffffff',
    marginBottom: 16,
    color: '#2d3748',
  },
});