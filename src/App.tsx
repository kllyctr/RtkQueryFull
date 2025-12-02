import React, { useState } from "react";
import { SafeAreaView, View, Button, StyleSheet } from "react-native";
import { Provider } from "react-redux";
import { store } from "./app/store";
import { useAppSelector } from "./app/hooks";

import LoginScreen from "./screens/LoginScreen";
import SignUpScreen from "./screens/SignUpScreen";
import ProductsScreen from "./screens/ProductsScreen";
import ProfileScreen from "./screens/ProfileScreen";
import CategoriesScreen from "./screens/CategoriesScreen";

type AppTabs = "products" | "profile" | "categories";
type AuthView = "login" | "signup";

function InnerApp() {
  const isLoggedIn = useAppSelector((state) => !!state.auth.user);

  const [authView, setAuthView] = useState<AuthView>("login");
  const [tab, setTab] = useState<AppTabs>("products");

  // ---- AUTH FLOWS ----
  if (!isLoggedIn) {
    if (authView === "login") {
      return <LoginScreen goToSignUp={() => setAuthView("signup")} />;
    }
    return <SignUpScreen goToLogin={() => setAuthView("login")} />;
  }

  // ---- MAIN APP WITH BOTTOM TABS ----
  return (
    <SafeAreaView style={styles.container}>
      {/* Screen content */}
      <View style={styles.content}>
        {tab === "products" && <ProductsScreen />}
        {tab === "profile" && <ProfileScreen />}
        {tab === "categories" && <CategoriesScreen />}
      </View>

      {/* Bottom tab bar */}
      <View style={styles.tabBar}>
        <TabButton
          label="Products"
          active={tab === "products"}
          onPress={() => setTab("products")}
        />
        <TabButton
          label="Profile"
          active={tab === "profile"}
          onPress={() => setTab("profile")}
        />
        <TabButton
          label="Categories"
          active={tab === "categories"}
          onPress={() => setTab("categories")}
        />
      </View>
    </SafeAreaView>
  );
}

// Simple reusable tab button
import { TouchableOpacity, Text } from "react-native";

type TabButtonProps = {
  label: string;
  active: boolean;
  onPress: () => void;
};

function TabButton({ label, active, onPress }: TabButtonProps) {
  return (
    <TouchableOpacity
      style={[styles.tabButton, active && styles.tabButtonActive]}
      onPress={onPress}
    >
      <Text
        style={[
          styles.tabButtonText,
          active && styles.tabButtonTextActive,
        ]}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  content: {
    flex: 1,
  },
  tabBar: {
    flexDirection: "row",
    borderTopWidth: 1,
    borderTopColor: "#ddd",
    paddingVertical: 6,
    backgroundColor: "#f8f8f8",
  },
  tabButton: {
    flex: 1, // equal width
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 10,
  },
  tabButtonActive: {
    borderTopWidth: 3,
    borderTopColor: "#0A84FF",
    backgroundColor: "#e9f2ff",
  },
  tabButtonText: {
    fontSize: 14,
    color: "#777",
    fontWeight: "500",
  },
  tabButtonTextActive: {
    color: "#0A84FF",
    fontWeight: "bold",
  },
  tabRow: {
    alignContent: "flex-end",
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 8,
  },
});


export default function App() {
  return (
    <Provider store={store}>
      <InnerApp />
    </Provider>
  );
}