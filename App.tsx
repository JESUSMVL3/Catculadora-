import React, { useState, useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, TextInput, View, Image, TouchableOpacity } from 'react-native';
import InicioAdmin from './assets/InicioAdmin.png';
import GarfieldGordo from './assets/GarfieldGordo.png';
import GatoFlaco from './assets/GatoFlaco.png';
import GatoFlaco from './assets/Gatito.png';
import SplashScreen from "./assets/SplashScreen"; // 


export default function App() {
  const [showSplash, setShowSplash] = useState(true); //
  const [peso, setPeso] = useState('');
  const [altura, setAltura] = useState('');
  const [sexo, setSexo] = useState('hombre');
  const [imc, setImc] = useState<number | null>(null);
  const [mensaje, setMensaje] = useState('');
  useEffect(() => {
    // Ocultar el splash después de 8 segundos
    const timer = setTimeout(() => setShowSplash(false), 8000);
    return () => clearTimeout(timer); // 
  }, []);


  useEffect(() => {
    const peso1 = parseFloat(peso);
    const altura1 = parseFloat(altura);

    if (!isNaN(peso1) && !isNaN(altura1) && peso1 > 0 && altura1 > 0) {
      const calcImc = peso1 / ((altura1 / 100) ** 2);
      setImc(calcImc);

      if (sexo === 'hombre') {
        if (calcImc < 18.5) {
          setMensaje(
            <View>
              <Text>Estás bajo de peso</Text>
              <Image source={GatoFlaco} style={styles.image} />
            </View>
          );
        } else if (calcImc >= 18.5 && calcImc < 24.9) {
          setMensaje(
            <View>
              <Text>Estás en tu peso ideal</Text>
              <Image source={Gatito} style={styles.image} />
            </View>
          );
        } else {
          setMensaje(
            <View>
              <Text>Estás en sobrepeso</Text>
              <Image source={GarfieldGordo} style={styles.image} />
            </View>
          );
        }
      } else {
        if (calcImc < 18.5) {
          setMensaje(
            <View>
              <Text>Estás bajo de peso</Text>
              <Image source={GatoFlaco} style={styles.image} />
            </View>
          );
        } else if (calcImc >= 18.5 && calcImc < 24.9) {
          setMensaje(
            <View>
              <Text>Estás en tu peso ideal</Text>
              <Image source={Gatito} style={styles.image} />
            </View>
          );
        } else {
          setMensaje(
            <View>
              <Text>Estás en sobrepeso</Text>
              <Image source={GarfieldGordo} style={styles.image} />
            </View>
          );
        }
        if (showSplash) {
          // Mostrar el splash antes de que pase el tiempo
          return (
            <SplashScreen /> // Aquí deberías tener un componente SplashScreen que renderiza tu pantalla inicial
          );
        }
      }
    } else {
      setImc(null);
      setMensaje('');
    }
  }, [peso, altura, sexo]);

  const handlePesoChange = (text: string) => {
    const newText = text.replace(/[^0-9.]/g, '');
    setPeso(newText);
  };

  const handleAlturaChange = (text: string) => {
    const newText = text.replace(/[^0-9]/g, ''); // Solo permite números
    setAltura(newText);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Calculadora de IMC</Text>
      <Image source={InicioAdmin} style={styles.image1} />
      <Text style={styles.selection}>Elige tu Sexo</Text>
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[styles.button, sexo === 'hombre' && styles.selectedButton]}
          onPress={() => setSexo('hombre')}
        >
          <Text style={styles.buttonText}>Hombre</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.button, sexo === 'mujer' && styles.selectedButton]}
          onPress={() => setSexo('mujer')}
        >
          <Text style={styles.buttonText}>Mujer</Text>
        </TouchableOpacity>
      </View>
      <TextInput
        style={styles.input}
        placeholder="Ingrese su peso en Kg"
        placeholderTextColor="#888"
        keyboardType="numeric"
        onChangeText={handlePesoChange}
        value={peso}
      />
      <TextInput
        style={styles.input}
        placeholder="Ingrese su altura en cm ejemplo (170)"
        placeholderTextColor="#888"
        keyboardType="numeric"
        onChangeText={handleAlturaChange}
        value={altura}
      />
      {imc && (
        <Text>Tu IMC es: {imc.toFixed(2)}</Text>
      )}
      {mensaje}
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 50,
    fontFamily: 'cursive',
    fontWeight: 'bold', 
    marginBottom: 5,  
  },
  selection: {
    fontSize: 20,
    fontFamily: 'cursive',
    marginBottom: 5
  },
  input: {
    maxWidth: 300,
    height: 40,
    borderColor: '#ccc',
    borderWidth: 1,
    marginBottom: 10,
    paddingHorizontal: 10,
    width: '80%',
  },
  image1: {
    width: 150,
    height: 150,
    marginTop: 20,
    marginBottom: 5
  },
  image: {
    width: 100,
    height: 100,
    marginTop: 20,
  },
  buttonContainer: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  button: {
    maxWidth: 300,
    padding: 10,
    margin: 5,
    backgroundColor: '#ccc',
    alignItems: 'center',
  },
  selectedButton: {
    backgroundColor: '#7ec8e3',
  },
  buttonText: {
    color: '#fff',
  },
});