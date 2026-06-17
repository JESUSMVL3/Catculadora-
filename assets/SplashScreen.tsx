import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import * as SplashScreen from 'expo-splash-screen';

const SplashScreenComponent: React.FC = () => {
  useEffect(() => {
    const prepare = async () => {
      // Evitar que el splash screen se cierre automáticamente
      await SplashScreen.preventAutoHideAsync();
      // Aquí puedes hacer cualquier carga de datos o inicialización, si es necesario
      setTimeout(() => {
        // Después de la inicialización, ocultamos el splash
        SplashScreen.hideAsync();
      }, 8000); // Simulamos un tiempo de carga de 8 segundos
    };

    prepare();
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.logoContainer}>
        <Image source={require('../assets/splash-icon.png')} style={styles.logo} />
      </View>
      <Text style={styles.universityText}>Universidad Tecnológica de la Sierra Hidalguense</Text>
      <Text style={styles.authorText}>Hecho por: Jesus Angel Hernandez</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  logoContainer: {
    marginBottom: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    width: 150,
    height: 150,
    resizeMode: 'contain',
  },
  universityText: {
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },
  authorText: {
    fontSize: 14,
    textAlign: 'center',
    color: '#555',
  },
});

export default SplashScreenComponent;
