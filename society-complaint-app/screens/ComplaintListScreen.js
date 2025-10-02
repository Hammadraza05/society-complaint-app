// screens/ComplaintListScreen.js
import React, { useEffect, useState } from "react";
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from "react-native";
import { collection, query, where, orderBy, onSnapshot } from "firebase/firestore";
import { db, auth } from "../firebaseConfig";

export default function ComplaintListScreen({ navigation, route }) {
  const onlyUser = route.params?.onlyUser ?? true;
  const [complaints, setComplaints] = useState([]);

  useEffect(() => {
    let q;
    const col = collection(db, "complaints");
    if (onlyUser) {
      q = query(col, where("userId", "==", auth.currentUser.uid), orderBy("createdAt", "desc"));
    } else {
      q = query(col, orderBy("createdAt", "desc"));
    }
    const unsub = onSnapshot(q, (snapshot) => {
      const list = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
      setComplaints(list);
    }, (err) => console.log("snapshot err", err));
    return () => unsub();
  }, [onlyUser]);

  const getStatusColor = (status) => {
    switch (status) {
      case "Pending": return "#ff9800";
      case "In Progress": return "#2196f3";
      case "Resolved": return "#4caf50";
      default: return "#666";
    }
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate("ComplaintDetail", { id: item.id })}
    >
      <View style={styles.cardHeader}>
        <Text style={styles.title}>{item.title}</Text>
        <View style={[styles.statusBadge, { backgroundColor: getStatusColor(item.status) + "20" }]}>
          <Text style={[styles.statusText, { color: getStatusColor(item.status) }]}>
            {item.status}
          </Text>
        </View>
      </View>
      <Text style={styles.category}>📂 {item.category}</Text>
      <Text style={styles.meta}>👤 {item.userName || item.userId}</Text>
      <Text style={styles.location}>🏠 Block {item.userBlock} • House {item.userHouse}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>
          {onlyUser ? "📋 My Complaints" : "🏢 All Complaints"}
        </Text>
        <Text style={styles.headerSubtitle}>
          {complaints.length} complaint{complaints.length !== 1 ? 's' : ''} found
        </Text>
      </View>

      <FlatList
        data={complaints}
        keyExtractor={(i) => i.id}
        renderItem={renderItem}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>📝 No complaints found</Text>
            <Text style={styles.emptySubtext}>
              {onlyUser ? "You haven't submitted any complaints yet." : "No complaints have been submitted yet."}
            </Text>
          </View>
        }
        contentContainerStyle={styles.listContainer}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1a1a1a",
  },
  header: {
    backgroundColor: "#2a2a2a",
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(212, 175, 55, 0.2)",
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#D4AF37",
    marginBottom: 5,
  },
  headerSubtitle: {
    fontSize: 16,
    color: "#D4AF37",
    opacity: 0.8,
  },
  listContainer: {
    padding: 15,
  },
  card: {
    backgroundColor: "#2a2a2a",
    borderWidth: 1,
    borderColor: "#D4AF37",
    borderRadius: 15,
    padding: 20,
    marginBottom: 15,
    shadowColor: "#D4AF37",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 8,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#D4AF37",
    flex: 1,
    marginRight: 10,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 12,
    fontWeight: "600",
  },
  category: {
    fontSize: 16,
    color: "#D4AF37",
    marginBottom: 5,
    opacity: 0.9,
  },
  meta: {
    fontSize: 14,
    color: "#D4AF37",
    marginBottom: 5,
    opacity: 0.8,
  },
  location: {
    fontSize: 14,
    color: "#D4AF37",
    opacity: 0.7,
  },
  emptyContainer: {
    alignItems: "center",
    padding: 40,
  },
  emptyText: {
    fontSize: 20,
    color: "#D4AF37",
    marginBottom: 10,
  },
  emptySubtext: {
    fontSize: 16,
    color: "#D4AF37",
    opacity: 0.7,
    textAlign: "center",
  },
});
