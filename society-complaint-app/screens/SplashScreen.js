import React, { useEffect } from "react";
import { View, Text, StyleSheet, StatusBar, Image } from "react-native";

export default function SplashScreen({ navigation }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace("Welcome");
    }, 3000); // Show splash screen for 3 seconds

    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#D4AF37" />
      <Image source={require('../assets/GECHS LOGO.png')} style={styles.logo} />
      <Text style={styles.appName}>GECHS</Text>
      <Text style={styles.subtitle}>HOUSING SOCIETY</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1a1a1a",
    justifyContent: "center",
    alignItems: "center",
  },
  logo: {
    width: 200,
    height: 200,
    marginBottom: 30,
    resizeMode: 'contain',
  },
  appName: {
    fontSize: 48,
    fontWeight: "900",
    color: "#D4AF37",
    fontStyle: "italic",
    letterSpacing: 6,
    textShadowColor: "rgba(212, 175, 55, 0.5)",
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 8,
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#D4AF37",
    letterSpacing: 3,
    textShadowColor: "rgba(212, 175, 55, 0.3)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 4,
  },
});
