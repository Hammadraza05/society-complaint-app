import React, { useState, useContext, useEffect } from "react";
import { View, Text, TouchableOpacity, StyleSheet, Alert, ScrollView } from "react-native";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db, auth } from "../firebaseConfig";
import { AuthContext } from "../App";

export default function PaymentFormScreen({ navigation, route }) {
  const { profile } = useContext(AuthContext);
  const [loading, setLoading] = useState(false);
  const type = route.params?.type || "Payment";

  const handleSubmit = async () => {
    setLoading(true);
    try {
      await addDoc(collection(db, "payments"), {
        userId: auth.currentUser.uid,
        userName: profile?.name || "",
        userBlock: profile?.block || "",
        userHouse: profile?.house || "",
        type,
        category: "Monthly",
        status: "Pending",
        createdAt: serverTimestamp()
      });
      Alert.alert("Success", `${type} payment submitted.`);
      navigation.goBack();
    } catch (err) {
      console.log("Payment error:", err);
      Alert.alert("Error", "Could not submit payment.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>💳 {type} Payment</Text>
        <Text style={styles.headerSubtitle}>Submit your payment request</Text>
      </View>

      <View style={styles.formContainer}>
        <TouchableOpacity
          style={[styles.submitButton, loading && styles.submitButtonDisabled]}
          onPress={handleSubmit}
          disabled={loading}
        >
          <Text style={styles.submitButtonText}>📤 Submit {type} Payment</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#1a1a1a",
  },
  header: {
    backgroundColor: "#2a2a2a",
    padding: 25,
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "rgba(212, 175, 55, 0.2)",
  },
  headerTitle: {
    fontSize: 24,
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
  formContainer: {
    padding: 20,
  },
  submitButton: {
    backgroundColor: "#D4AF37",
    borderRadius: 15,
    paddingVertical: 18,
    alignItems: "center",
    marginTop: 10,
    shadowColor: "#D4AF37",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 10,
  },
  submitButtonDisabled: {
    opacity: 0.6,
  },
  submitButtonText: {
    color: "#1a1a1a",
    fontSize: 18,
    fontWeight: "bold",
    letterSpacing: 1,
  },
});
