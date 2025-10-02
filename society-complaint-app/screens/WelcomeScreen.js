import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, StatusBar, Image } from "react-native";

export default function WelcomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#D4AF37" />
      <View style={styles.header}>
        <Image source={require('../assets/GECHS LOGO.png')} style={styles.logo} />
        <Text style={styles.appName}>GECHS</Text>
        <Text style={styles.welcomeText}>Welcome</Text>
      </View>
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.loginButton} onPress={() => navigation.navigate("Login")}>
          <Text style={styles.loginButtonText}>Login</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.signupButton} onPress={() => navigation.navigate("Signup")}>
          <Text style={styles.signupButtonText}>Create Account</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1a1a1a",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  header: {
    alignItems: "center",
    marginBottom: 40,
  },
  logo: {
    width: 120,
    height: 120,
    marginBottom: 20,
    resizeMode: 'contain',
  },
  appName: {
    fontSize: 36,
    fontWeight: "900",
    color: "#D4AF37",
    fontStyle: "italic",
    letterSpacing: 4,
    textShadowColor: "rgba(212, 175, 55, 0.5)",
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 6,
    marginBottom: 10,
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: "600",
    color: "#D4AF37",
    textAlign: "center",
    opacity: 0.9,
  },
  buttonContainer: {
    width: "100%",
    alignItems: "center",
  },
  loginButton: {
    backgroundColor: "#D4AF37",
    borderRadius: 15,
    paddingVertical: 18,
    alignItems: "center",
    marginBottom: 18,
    shadowColor: "#D4AF37",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 10,
    width: "80%",
  },
  loginButtonText: {
    color: "#1a1a1a",
    fontSize: 18,
    fontWeight: "bold",
    letterSpacing: 1,
  },
  signupButton: {
    borderWidth: 2,
    borderColor: "#D4AF37",
    borderRadius: 15,
    paddingVertical: 18,
    alignItems: "center",
    backgroundColor: "transparent",
    width: "80%",
  },
  signupButtonText: {
    color: "#D4AF37",
    fontSize: 18,
    fontWeight: "bold",
    letterSpacing: 1,
  },
});
