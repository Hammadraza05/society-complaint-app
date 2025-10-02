// screens/SignupScreen.js
import React, { useState, useContext } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Alert, StatusBar, Image } from "react-native";
import { Picker } from '@react-native-picker/picker';
import { createUserWithEmailAndPassword, sendEmailVerification } from "firebase/auth";
import { auth, db } from "../firebaseConfig";
import { setDoc, doc, serverTimestamp } from "firebase/firestore";
import { AuthContext } from "../App";

export default function SignupScreen({ navigation }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [block, setBlock] = useState("");
  const [street, setStreet] = useState("");
  const [house, setHouse] = useState("");
  const [address, setAddress] = useState("");
  const [userType, setUserType] = useState("");

  const { setProfile } = useContext(AuthContext);

  const handleSignup = async () => {
    // Basic validation
    if (!name || !email || !password || !confirmPassword || !block || !street || !house || !address || !userType) {
      Alert.alert("Missing fields", "Please fill all fields including user type.");
      return;
    }
    if (password !== confirmPassword) {
      Alert.alert("Password mismatch", "Password and Confirm Password must be the same.");
      return;
    }
    try {
      const userCred = await createUserWithEmailAndPassword(auth, email.trim(), password);
      const uid = userCred.user.uid;

      await sendEmailVerification(userCred.user);

      // Save profile to Firestore 'users' collection
      const userDoc = {
        name,
        phone,
        email: email.trim(),
        block,
        street,
        house,
        address,
        role: "resident", // default
        userType,
        createdAt: serverTimestamp()
      };

      await setDoc(doc(db, "users", uid), userDoc);

      // update local profile context immediately
      setProfile(userDoc);

      Alert.alert("Success", "Account created. Please verify your email.");
      // On auth state change, App navigator will switch to resident flow
    } catch (err) {
      console.log("Signup error:", err.message || err);
      Alert.alert("Signup failed", err.message || "An error occurred.");
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#D4AF37" />
      <View style={styles.header}>
        <Image source={require('../assets/GECHS LOGO.png')} style={styles.logo} />
        <Text style={styles.appName}>GECHS</Text>
        <Text style={styles.title}>Create account</Text>
      </View>
      <View style={styles.formContainer}>
        <TextInput
          placeholder="Full name"
          style={styles.input}
          value={name}
          onChangeText={setName}
          placeholderTextColor="#999"
        />
        <TextInput
          placeholder="Phone"
          style={styles.input}
          value={phone}
          onChangeText={setPhone}
          keyboardType="phone-pad"
          placeholderTextColor="#999"
        />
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
          secureTextEntry
          value={password}
          onChangeText={setPassword}
          placeholderTextColor="#999"
        />
        <TextInput
          placeholder="Confirm Password"
          style={styles.input}
          secureTextEntry
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          placeholderTextColor="#999"
        />
        <TextInput
          placeholder="Block"
          style={styles.input}
          value={block}
          onChangeText={setBlock}
          placeholderTextColor="#999"
        />
        <TextInput
          placeholder="Street"
          style={styles.input}
          value={street}
          onChangeText={setStreet}
          placeholderTextColor="#999"
        />
        <TextInput
          placeholder="House/Flat No."
          style={styles.input}
          value={house}
          onChangeText={setHouse}
          placeholderTextColor="#999"
        />
        <TextInput
          placeholder="Full Address"
          style={styles.input}
          value={address}
          onChangeText={setAddress}
          placeholderTextColor="#999"
        />
        <View style={styles.pickerContainer}>
          <Picker
            selectedValue={userType}
            onValueChange={(itemValue) => setUserType(itemValue)}
            style={styles.picker}
            dropdownIconColor="#D4AF37"
          >
            <Picker.Item label="Select User Type" value="" />
            <Picker.Item label="Owner - Residential" value="Owner - Residential" />
            <Picker.Item label="Owner - Commercial" value="Owner - Commercial" />
            <Picker.Item label="Tenant - Residential" value="Tenant - Residential" />
            <Picker.Item label="Tenant - Commercial" value="Tenant - Commercial" />
          </Picker>
        </View>

        <TouchableOpacity style={styles.signupButton} onPress={handleSignup}>
          <Text style={styles.signupButtonText}>Sign up</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.loginButton} onPress={() => navigation.navigate("Login")}>
          <Text style={styles.loginButtonText}>Already have an account? Login</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#1a1a1a",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  header: {
    alignItems: "center",
    marginBottom: 20,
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
  title: {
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
    marginBottom: 20,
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
  pickerContainer: {
    borderWidth: 1,
    borderColor: "#D4AF37",
    borderRadius: 15,
    marginBottom: 18,
    backgroundColor: "#3a3a3a",
    shadowColor: "#D4AF37",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  picker: {
    color: "#fff",
    fontSize: 16,
  },
  signupButton: {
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
  signupButtonText: {
    color: "#1a1a1a",
    fontSize: 18,
    fontWeight: "bold",
    letterSpacing: 1,
  },
  loginButton: {
    borderWidth: 2,
    borderColor: "#D4AF37",
    borderRadius: 15,
    paddingVertical: 18,
    alignItems: "center",
    backgroundColor: "transparent",
  },
  loginButtonText: {
    color: "#D4AF37",
    fontSize: 18,
    fontWeight: "bold",
    letterSpacing: 1,
  },
});
