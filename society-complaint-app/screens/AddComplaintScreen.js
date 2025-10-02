// screens/AddComplaintScreen.js
import React, { useState, useContext, useEffect } from "react";
import { View, TextInput, TouchableOpacity, StyleSheet, Alert, Image, Text, ScrollView } from "react-native";
import * as ImagePicker from "expo-image-picker";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db, storage, auth } from "../firebaseConfig";
import { ref as sRef, uploadBytes, getDownloadURL } from "firebase/storage";
import { AuthContext } from "../App";

export default function AddComplaintScreen({ navigation, route }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [image, setImage] = useState(null);
  const { profile } = useContext(AuthContext);

  useEffect(() => {
    if (route.params?.category) {
      setCategory(route.params.category);
    }
  }, [route.params?.category]);

  const pickImage = async () => {
    const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!perm.granted) {
      Alert.alert("Permission needed", "Please allow access to photos.");
      return;
    }
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.6,
      allowsEditing: true
    });
    if (!result.cancelled) {
      setImage(result.uri);
    }
  };

  const uploadImageAsync = async (uri, path) => {
    const response = await fetch(uri);
    const blob = await response.blob();
    const ref = sRef(storage, path);
    await uploadBytes(ref, blob);
    const url = await getDownloadURL(ref);
    return url;
  };

  const handleAdd = async () => {
    if (!title || !description || !category) {
      Alert.alert("Missing fields", "Please fill title, description, category.");
      return;
    }
    try {
      let imageUrl = "";
      if (image) {
        const path = `complaints/${auth.currentUser.uid}_${Date.now()}`;
        imageUrl = await uploadImageAsync(image, path);
      }

      const docRef = await addDoc(collection(db, "complaints"), {
        userId: auth.currentUser.uid,
        userName: profile?.name || "",
        userBlock: profile?.block || "",
        userHouse: profile?.house || "",
        title,
        description,
        category,
        imageUrl,
        status: "Pending",
        createdAt: serverTimestamp()
      });

      Alert.alert("Success", "Complaint submitted.");
      navigation.goBack();
    } catch (err) {
      console.log("Add complaint error:", err);
      Alert.alert("Error", "Could not submit complaint.");
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>📝 New Complaint</Text>
        <Text style={styles.headerSubtitle}>Submit your maintenance request</Text>
      </View>

      <View style={styles.formContainer}>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Title</Text>
          <TextInput
            style={styles.input}
            value={title}
            onChangeText={setTitle}
            placeholder="Brief title for your complaint"
            placeholderTextColor="#999"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Category</Text>
          <TextInput
            style={styles.input}
            value={category}
            onChangeText={setCategory}
            placeholder="e.g., Plumbing, Electrical, Cleaning"
            placeholderTextColor="#999"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Description</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            multiline
            numberOfLines={4}
            value={description}
            onChangeText={setDescription}
            placeholder="Describe the issue in detail..."
            placeholderTextColor="#999"
            textAlignVertical="top"
          />
        </View>

        <View style={styles.imageSection}>
          <Text style={styles.label}>Image (Optional)</Text>
          {image ? (
            <View style={styles.imagePreview}>
              <Image source={{ uri: image }} style={styles.previewImage} resizeMode="cover" />
              <TouchableOpacity
                style={styles.removeImageButton}
                onPress={() => setImage(null)}
              >
                <Text style={styles.removeImageText}>✕</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <TouchableOpacity style={styles.pickImageButton} onPress={pickImage}>
              <Text style={styles.pickImageText}>📷 Select Image</Text>
            </TouchableOpacity>
          )}
        </View>

        <TouchableOpacity style={styles.submitButton} onPress={handleAdd}>
          <Text style={styles.submitButtonText}>📤 Submit Complaint</Text>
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
    height: 120,
    textAlignVertical: "top",
  },
  imageSection: {
    marginBottom: 20,
  },
  imagePreview: {
    position: "relative",
    marginBottom: 10,
  },
  previewImage: {
    width: "100%",
    height: 200,
    borderRadius: 15,
    borderWidth: 2,
    borderColor: "#D4AF37",
  },
  removeImageButton: {
    position: "absolute",
    top: 10,
    right: 10,
    backgroundColor: "rgba(220, 20, 60, 0.8)",
    borderRadius: 20,
    width: 30,
    height: 30,
    justifyContent: "center",
    alignItems: "center",
  },
  removeImageText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  pickImageButton: {
    backgroundColor: "#2a2a2a",
    borderWidth: 2,
    borderColor: "#D4AF37",
    borderRadius: 15,
    padding: 20,
    alignItems: "center",
    borderStyle: "dashed",
  },
  pickImageText: {
    color: "#D4AF37",
    fontSize: 16,
    fontWeight: "600",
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
  submitButtonText: {
    color: "#1a1a1a",
    fontSize: 18,
    fontWeight: "bold",
    letterSpacing: 1,
  },
});
