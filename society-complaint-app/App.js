// App.js
import React, { useEffect, useState, createContext } from "react";
import { ActivityIndicator, View } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { Provider as PaperProvider } from "react-native-paper";

import LoginScreen from "./screens/LoginScreen";
import SignupScreen from "./screens/SignupScreen";
import WelcomeScreen from "./screens/WelcomeScreen";
import SplashScreen from "./screens/SplashScreen";
import ResidentHomeScreen from "./screens/ResidentHomeScreen";
import AdminHomeScreen from "./screens/AdminHomeScreen";
import AddComplaintScreen from "./screens/AddComplaintScreen";
import ComplaintListScreen from "./screens/ComplaintListScreen";
import ComplaintDetailScreen from "./screens/ComplaintDetailScreen";
import ComplaintsScreen from "./screens/ComplaintsScreen";
import BookingScreen from "./screens/BookingScreen";
import PaymentsScreen from "./screens/PaymentsScreen";
import SportsPaymentScreen from "./screens/SportsPaymentScreen";
import PaymentFormScreen from "./screens/PaymentFormScreen";
import SuggestionScreen from "./screens/SuggestionScreen";

import { auth, db } from "./firebaseConfig";
import { onAuthStateChanged } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";

export const AuthContext = createContext();

const Stack = createStackNavigator();

export default function App() {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);        // firebase user object
  const [profile, setProfile] = useState(null);  // user document (role, name, block, ...)

  const [showSplash, setShowSplash] = React.useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 3000); // Show splash screen for 3 seconds

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (u) => {
      try {
        if (u) {
          setUser(u);
          // load profile from Firestore users collection
          const docRef = doc(db, "users", u.uid);
          const docSnap = await getDoc(docRef);
          if (docSnap.exists()) {
            setProfile(docSnap.data());
          } else {
            setProfile(null);
          }
        } else {
          setUser(null);
          setProfile(null);
        }
      } catch (err) {
        console.log("Auth listener error:", err);
      } finally {
        setLoading(false);
      }
    });
    return () => unsubscribe();
  }, []);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (showSplash) {
    return <SplashScreen navigation={{ replace: () => setShowSplash(false) }} />;
  }

  return (
    <AuthContext.Provider value={{ user, profile, setProfile }}>
      <PaperProvider>
        <NavigationContainer>
          <Stack.Navigator>
            {!user ? (
              // Auth flow
              <>
                <Stack.Screen name="Welcome" component={WelcomeScreen} options={{ headerShown: false }} />
                <Stack.Screen name="Login" component={LoginScreen} />
                <Stack.Screen name="Signup" component={SignupScreen} />
              </>
            ) : profile && profile.role === "admin" ? (
              // Admin flow
              <>
                <Stack.Screen name="AdminHome" component={AdminHomeScreen} options={{ title: "Admin - Complaints" }} />
                <Stack.Screen name="ComplaintDetail" component={ComplaintDetailScreen} options={{ title: "Complaint Detail" }} />
              </>
            ) : (
              // Resident flow
              <>
                <Stack.Screen name="ResidentHome" component={ResidentHomeScreen} options={{ title: "Home" }} />
                <Stack.Screen name="Complaints" component={ComplaintsScreen} options={{ title: "Complaints" }} />
                <Stack.Screen name="Booking" component={BookingScreen} options={{ title: "Booking" }} />
                <Stack.Screen name="Payments" component={PaymentsScreen} options={{ title: "Payments" }} />
                <Stack.Screen name="SportsPayment" component={SportsPaymentScreen} options={{ title: "Sports Payment" }} />
                <Stack.Screen name="PaymentForm" component={PaymentFormScreen} options={{ title: "Payment Form" }} />
                <Stack.Screen name="Suggestion" component={SuggestionScreen} options={{ title: "Suggestion" }} />
                <Stack.Screen name="AddComplaint" component={AddComplaintScreen} options={{ title: "New Complaint" }} />
                <Stack.Screen name="ComplaintList" component={ComplaintListScreen} options={{ title: "All Complaints" }} />
                <Stack.Screen name="ComplaintDetail" component={ComplaintDetailScreen} options={{ title: "Complaint Detail" }} />
              </>
            )}
          </Stack.Navigator>
        </NavigationContainer>
      </PaperProvider>
    </AuthContext.Provider>
  );
}
