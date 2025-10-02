import React, { useState, useContext } from "react";
import { View, TextInput, TouchableOpacity, StyleSheet, Alert, ScrollView, Text } from "react-native";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db, auth } from "../firebaseConfig";
import { AuthContext } from "../App";

export default function SuggestionScreen({ navigation }) {
  const [suggestion, setSuggestion] = useState("");
  const { profile } = useContext(AuthContext);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!suggestion.trim()) {
      Alert.alert("Missing Suggestion", "Please enter your suggestion.");
      return;
    }
    setLoading(true);
    try {
      await addDoc(collection(db, "suggestions"), {
        userId: auth.currentUser.uid,
        userName: profile?.name || "",
        userBlock: profile?.block || "",
        userHouse: profile?.house || "",
        suggestion,
        status: "Pending",
        createdAt: serverTimestamp()
      });
      Alert.alert("Success", "Suggestion submitted successfully.");
      setSuggestion("");
      navigation.goBack();
    } catch (err) {
      console.log("Suggestion error:", err);
      Alert.alert("Error", "Could not submit suggestion.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>💡 Suggestion Box</Text>
        <Text style={styles.headerSubtitle}>Share your ideas for society management</Text>
      </View>

      <View style={styles.formContainer}>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Your Suggestion</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            multiline
            numberOfLines={8}
            value={suggestion}
            onChangeText={setSuggestion}
            placeholder="Enter your suggestion here..."
            placeholderTextColor="#999"
            textAlignVertical="top"
            editable={!loading}
          />
        </View>

        <TouchableOpacity
          style={[styles.submitButton, loading && styles.submitButtonDisabled]}
          onPress={handleSubmit}
          disabled={loading}
        >
          <Text style={styles.submitButtonText}>📤 Submit Suggestion</Text>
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
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    color: "#D4AF37",
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: "#D4AF37",
    borderRadius: 15,
    padding: 18,
    fontSize: 16,
    backgroundColor: "#2a2a2a",
    color: "#fff",
    shadowColor: "#D4AF37",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  textArea: {
    height: 200,
    textAlignVertical: "top",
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
    backgroundColor: "#D4AF37",
    opacity: 0.6,
  },
  submitButtonText: {
    color: "#1a1a1a",
    fontSize: 18,
    fontWeight: "bold",
    letterSpacing: 1,
  },
});
