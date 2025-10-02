// screens/ResidentHomeScreen.js
import React, { useContext } from "react";
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Alert } from "react-native";
import { signOut } from "firebase/auth";
import { auth } from "../firebaseConfig";
import { AuthContext } from "../App";

export default function ResidentHomeScreen({ navigation }) {
  const { profile } = useContext(AuthContext);

  const handleLogout = () => {
    Alert.alert(
      "Logout",
      "Are you sure you want to logout?",
      [
        { text: "Cancel", style: "cancel" },
        { text: "Logout", onPress: () => signOut(auth) }
      ]
    );
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.welcomeText}>Welcome back</Text>
        <Text style={styles.userName}>{profile?.name || "Resident"}</Text>
        <View style={styles.userInfo}>
          <Text style={styles.infoText}>Block: {profile?.block}</Text>
          <Text style={styles.infoText}>House: {profile?.house}</Text>
        </View>
      </View>

      <View style={styles.menuContainer}>
        <TouchableOpacity
          style={styles.menuButton}
          onPress={() => navigation.navigate("Complaints")}
        >
          <Text style={styles.menuButtonText}>📝 Complaints</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.menuButton}
          onPress={() => navigation.navigate("Booking")}
        >
          <Text style={styles.menuButtonText}>📅 Booking</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.menuButton}
          onPress={() => navigation.navigate("Payments")}
        >
          <Text style={styles.menuButtonText}>💳 Monthly Payments</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.menuButton}
          onPress={() => navigation.navigate("Suggestion")}
        >
          <Text style={styles.menuButtonText}>💡 Suggestion</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.logoutButton}
          onPress={handleLogout}
        >
          <Text style={styles.logoutButtonText}>🚪 Logout</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1a1a1a",
  },
  header: {
    backgroundColor: "#2a2a2a",
    padding: 30,
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "rgba(212, 175, 55, 0.2)",
  },
  welcomeText: {
    fontSize: 16,
    color: "#D4AF37",
    marginBottom: 8,
    opacity: 0.8,
  },
  userName: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#D4AF37",
    marginBottom: 15,
    textShadowColor: "rgba(212, 175, 55, 0.3)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 4,
  },
  userInfo: {
    flexDirection: "row",
    gap: 20,
  },
  infoText: {
    fontSize: 16,
    color: "#D4AF37",
    opacity: 0.9,
  },
  menuContainer: {
    padding: 20,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  menuButton: {
    backgroundColor: "#2a2a2a",
    borderWidth: 1,
    borderColor: "#D4AF37",
    borderRadius: 15,
    padding: 15,
    marginBottom: 10,
    width: '48%',
    shadowColor: "#D4AF37",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 8,
  },
  menuButtonText: {
    color: "#D4AF37",
    fontSize: 18,
    fontWeight: "600",
    textAlign: "center",
    letterSpacing: 1,
  },
  logoutButton: {
    backgroundColor: "rgba(220, 20, 60, 0.1)",
    borderWidth: 1,
    borderColor: "#dc143c",
    borderRadius: 15,
    padding: 20,
    shadowColor: "#dc143c",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 8,
  },
  logoutButtonText: {
    color: "#dc143c",
    fontSize: 18,
    fontWeight: "600",
    textAlign: "center",
    letterSpacing: 1,
  },
});
