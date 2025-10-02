import React, { useState, useContext } from "react";
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Alert } from "react-native";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db, auth } from "../firebaseConfig";
import { AuthContext } from "../App";

export default function BookingScreen({ navigation }) {
  const { profile } = useContext(AuthContext);
  const [loading, setLoading] = useState(false);

  const bookingOptions = [
    { label: "Ground Wedding", icon: "💒", type: "Ground Wedding" },
    { label: "Ambulance", icon: "🚑", type: "Ambulance" },
  ];

  const handleBook = async (type) => {
    setLoading(true);
    try {
      await addDoc(collection(db, "bookings"), {
        userId: auth.currentUser.uid,
        userName: profile?.name || "",
        userBlock: profile?.block || "",
        userHouse: profile?.house || "",
        type,
        status: "Pending",
        createdAt: serverTimestamp()
      });
      Alert.alert("Success", `${type} booking submitted.`);
      navigation.goBack();
    } catch (err) {
      console.log("Booking error:", err);
      Alert.alert("Error", "Could not submit booking.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>📅 Booking</Text>
        <Text style={styles.headerSubtitle}>Reserve facilities or services</Text>
      </View>

      <View style={styles.optionsContainer}>
        {bookingOptions.map((option, index) => (
          <TouchableOpacity
            key={index}
            style={styles.optionButton}
            onPress={() => handleBook(option.type)}
            disabled={loading}
          >
            <Text style={styles.optionIcon}>{option.icon}</Text>
            <Text style={styles.optionText}>{option.label}</Text>
          </TouchableOpacity>
        ))}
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
  headerTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#D4AF37",
    marginBottom: 8,
    textShadowColor: "rgba(212, 175, 55, 0.3)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 4,
  },
  headerSubtitle: {
    fontSize: 16,
    color: "#D4AF37",
    opacity: 0.8,
  },
  optionsContainer: {
    padding: 20,
  },
  optionButton: {
    backgroundColor: "#2a2a2a",
    borderWidth: 1,
    borderColor: "#D4AF37",
    borderRadius: 15,
    padding: 25,
    marginBottom: 15,
    flexDirection: "row",
    alignItems: "center",
    shadowColor: "#D4AF37",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 8,
  },
  optionIcon: {
    fontSize: 24,
    marginRight: 15,
  },
  optionText: {
    color: "#D4AF37",
    fontSize: 18,
    fontWeight: "600",
    letterSpacing: 1,
  },
});
