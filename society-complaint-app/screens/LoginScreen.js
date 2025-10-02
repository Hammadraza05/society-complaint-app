// screens/LoginScreen.js
import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, StatusBar, Image } from "react-native";
import { signInWithEmailAndPassword, signInWithPhoneNumber, signInWithCredential, PhoneAuthProvider } from "firebase/auth";
import { auth } from "../firebaseConfig";

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loginMethod, setLoginMethod] = useState('email');
  const [phone, setPhone] = useState('');
  const [phoneCode, setPhoneCode] = useState('');
  const [verificationId, setVerificationId] = useState('');

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("Missing fields", "Enter email and password.");
      return;
    }
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
      // onAuthStateChanged in App.js will handle navigation
    } catch (err) {
      console.log("Login error", err);
      Alert.alert("Login failed", err.message || "Unable to login.");
    }
  };

  const sendPhoneCode = async () => {
    if (!phone) {
      Alert.alert("Enter phone number");
      return;
    }
    try {
      const phoneNumber = '+91' + phone.trim();
      const confirmation = await signInWithPhoneNumber(auth, phoneNumber);
      setVerificationId(confirmation.verificationId);
      setLoginMethod('phoneCode');
    } catch (err) {
      Alert.alert("Error sending code", err.message);
    }
  };

  const verifyPhoneCode = async () => {
    if (!phoneCode) {
      Alert.alert("Enter verification code");
      return;
    }
    try {
      const credential = PhoneAuthProvider.credential(verificationId, phoneCode);
      await signInWithCredential(auth, credential);
    } catch (err) {
      Alert.alert("Invalid code", err.message);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#D4AF37" />
      <View style={styles.header}>
        <Image source={require('../assets/GECHS LOGO.png')} style={styles.logo} />
        <Text style={styles.appName}>GECHS</Text>
        <Text style={styles.welcomeText}>Welcome back</Text>
      </View>
      <View style={styles.formContainer}>
        {loginMethod === 'email' && (
          <>
            <TextInput
              placeholder="Email"
              style={styles.input}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              placeholderTextColor="#999"
            />
            <TextInput
              placeholder="Password"
              style={styles.input}
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              placeholderTextColor="#999"
            />
            <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
              <Text style={styles.loginButtonText}>Login</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.phoneButton} onPress={() => setLoginMethod('phone')}>
              <Text style={styles.phoneButtonText}>Login with Phone</Text>
            </TouchableOpacity>
          </>
        )}
        {loginMethod === 'phone' && (
          <>
            <TextInput
              placeholder="Phone"
              style={styles.input}
              value={phone}
              onChangeText={setPhone}
              keyboardType="phone-pad"
              placeholderTextColor="#999"
            />
            <TouchableOpacity style={styles.loginButton} onPress={sendPhoneCode}>
              <Text style={styles.loginButtonText}>Send Verification Code</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.phoneButton} onPress={() => setLoginMethod('email')}>
              <Text style={styles.phoneButtonText}>Login with Email</Text>
            </TouchableOpacity>
          </>
        )}
        {loginMethod === 'phoneCode' && (
          <>
            <TextInput
              placeholder="Verification Code"
              style={styles.input}
              value={phoneCode}
              onChangeText={setPhoneCode}
              keyboardType="number-pad"
              placeholderTextColor="#999"
            />
            <TouchableOpacity style={styles.loginButton} onPress={verifyPhoneCode}>
              <Text style={styles.loginButtonText}>Verify Code</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.phoneButton} onPress={() => setLoginMethod('email')}>
              <Text style={styles.phoneButtonText}>Login with Email</Text>
            </TouchableOpacity>
          </>
        )}
        <TouchableOpacity style={styles.signupButton} onPress={() => navigation.navigate("Signup")}>
          <Text style={styles.signupButtonText}>Create account</Text>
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
  formContainer: {
    width: "100%",
    backgroundColor: "#2a2a2a",
    borderRadius: 25,
    padding: 30,
    shadowColor: "#D4AF37",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 15,
    borderWidth: 1,
    borderColor: "rgba(212, 175, 55, 0.2)",
  },
  input: {
    borderWidth: 1,
    borderColor: "#D4AF37",
    borderRadius: 15,
    padding: 18,
    marginBottom: 18,
    fontSize: 16,
    backgroundColor: "#3a3a3a",
    color: "#fff",
    shadowColor: "#D4AF37",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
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
  },
  loginButtonText: {
    color: "#1a1a1a",
    fontSize: 18,
    fontWeight: "bold",
    letterSpacing: 1,
  },
  phoneButton: {
    borderWidth: 2,
    borderColor: "#D4AF37",
    borderRadius: 15,
    paddingVertical: 18,
    alignItems: "center",
    marginBottom: 18,
    backgroundColor: "transparent",
  },
  phoneButtonText: {
    color: "#D4AF37",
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
  },
  signupButtonText: {
    color: "#D4AF37",
    fontSize: 18,
    fontWeight: "bold",
    letterSpacing: 1,
  },
});
