import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from "react-native";

export default function PaymentsScreen({ navigation }) {
  const paymentOptions = [
    { label: "Water", icon: "💧", type: "Water" },
    { label: "Society Payment", icon: "🏢", type: "Society Payment" },
    { label: "Donations", icon: "💰", type: "Donations" },
    { label: "Sports Payment", icon: "⚽", navigate: "SportsPayment" },
  ];

  const handleSelect = (option) => {
    if (option.navigate) {
      navigation.navigate(option.navigate);
    } else {
      // For now, navigate to a payment form or something
      navigation.navigate("PaymentForm", { type: option.type });
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>💳 Monthly Payments</Text>
        <Text style={styles.headerSubtitle}>Manage your society payments</Text>
      </View>

      <View style={styles.optionsContainer}>
        {paymentOptions.map((option, index) => (
          <TouchableOpacity
            key={index}
            style={styles.optionButton}
            onPress={() => handleSelect(option)}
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
