// screens/ComplaintDetailScreen.js
import React, { useEffect, useState, useContext } from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet, Alert, ScrollView } from "react-native";
import { doc, getDoc, updateDoc, serverTimestamp } from "firebase/firestore";
import { db, auth } from "../firebaseConfig";
import { AuthContext } from "../App";

export default function ComplaintDetailScreen({ route, navigation }) {
  const { id } = route.params;
  const [complaint, setComplaint] = useState(null);
  const { profile } = useContext(AuthContext);
  const isAdmin = profile?.role === "admin";

  useEffect(() => {
    const load = async () => {
      try {
        const dref = doc(db, "complaints", id);
        const snap = await getDoc(dref);
        if (snap.exists()) setComplaint({ id: snap.id, ...snap.data() });
      } catch (err) {
        console.log("Load complaint error:", err);
      }
    };
    load();
  }, [id]);

  const getStatusColor = (status) => {
    switch (status) {
      case "Pending": return "#ff9800";
      case "In Progress": return "#2196f3";
      case "Resolved": return "#4caf50";
      default: return "#666";
    }
  };

  const changeStatus = async (newStatus) => {
    try {
      const ref = doc(db, "complaints", id);
      await updateDoc(ref, { status: newStatus, updatedAt: serverTimestamp(), resolvedBy: auth.currentUser.uid });
      Alert.alert("Updated", `Status set to ${newStatus}`);
      const snap = await getDoc(ref);
      setComplaint({ id: snap.id, ...snap.data() });
    } catch (err) {
      console.log("Update error", err);
      Alert.alert("Error", "Could not update status.");
    }
  };

  if (!complaint) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>📋 Loading complaint details...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{complaint.title}</Text>
        <View style={[styles.statusBadge, { backgroundColor: getStatusColor(complaint.status) + "20" }]}>
          <Text style={[styles.statusText, { color: getStatusColor(complaint.status) }]}>
            {complaint.status}
          </Text>
        </View>
      </View>

      <View style={styles.content}>
        <View style={styles.infoSection}>
          <Text style={styles.sectionTitle}>📂 Category</Text>
          <Text style={styles.infoText}>{complaint.category}</Text>
        </View>

        <View style={styles.infoSection}>
          <Text style={styles.sectionTitle}>👤 Submitted by</Text>
          <Text style={styles.infoText}>{complaint.userName}</Text>
          <Text style={styles.subInfo}>🏠 Block {complaint.userBlock} • House {complaint.userHouse}</Text>
        </View>

        <View style={styles.infoSection}>
          <Text style={styles.sectionTitle}>📝 Description</Text>
          <Text style={styles.descriptionText}>{complaint.description}</Text>
        </View>

        {complaint.imageUrl && (
          <View style={styles.imageSection}>
            <Text style={styles.sectionTitle}>📷 Attached Image</Text>
            <Image source={{ uri: complaint.imageUrl }} style={styles.complaintImage} resizeMode="cover" />
          </View>
        )}

        {isAdmin && (
          <View style={styles.adminSection}>
            <Text style={styles.sectionTitle}>⚙️ Admin Actions</Text>
            <TouchableOpacity
              style={styles.actionButton}
              onPress={() => changeStatus("In Progress")}
            >
              <Text style={styles.actionButtonText}>🔄 Set In Progress</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.resolveButton}
              onPress={() => changeStatus("Resolved")}
            >
              <Text style={styles.resolveButtonText}>✅ Mark as Resolved</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1a1a1a",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#1a1a1a",
  },
  loadingText: {
    fontSize: 18,
    color: "#D4AF37",
  },
  header: {
    backgroundColor: "#2a2a2a",
    padding: 25,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(212, 175, 55, 0.2)",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#D4AF37",
    marginBottom: 10,
  },
  statusBadge: {
    alignSelf: "flex-start",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
  },
  statusText: {
    fontSize: 14,
    fontWeight: "600",
  },
  content: {
    padding: 20,
  },
  infoSection: {
    backgroundColor: "#2a2a2a",
    borderWidth: 1,
    borderColor: "#D4AF37",
    borderRadius: 15,
    padding: 20,
    marginBottom: 15,
    shadowColor: "#D4AF37",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#D4AF37",
    marginBottom: 10,
  },
  infoText: {
    fontSize: 16,
    color: "#D4AF37",
    marginBottom: 5,
    opacity: 0.9,
  },
  subInfo: {
    fontSize: 14,
    color: "#D4AF37",
    opacity: 0.7,
  },
  descriptionText: {
    fontSize: 16,
    color: "#D4AF37",
    lineHeight: 24,
    opacity: 0.9,
  },
  imageSection: {
    marginBottom: 15,
  },
  complaintImage: {
    width: "100%",
    height: 250,
    borderRadius: 15,
    borderWidth: 2,
    borderColor: "#D4AF37",
  },
  adminSection: {
    marginTop: 10,
  },
  actionButton: {
    backgroundColor: "#2a2a2a",
    borderWidth: 1,
    borderColor: "#2196f3",
    borderRadius: 15,
    padding: 15,
    marginBottom: 10,
  },
  actionButtonText: {
    color: "#2196f3",
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
  },
  resolveButton: {
    backgroundColor: "#4caf50",
    borderRadius: 15,
    padding: 15,
    shadowColor: "#4caf50",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  resolveButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
    letterSpacing: 1,
  },
});
