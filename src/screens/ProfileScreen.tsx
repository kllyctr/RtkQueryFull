import React, { useEffect, useState } from "react";
import {
  ScrollView,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Alert,
  View,
} from "react-native";
import {
  useGetProfileQuery,
  useUpdateProfileMutation,
} from "../api/profileApi";
import { useAppSelector, useAppDispatch } from "../app/hooks";
import { setCredentials } from "../features/auth/authSlice";

export default function ProfileScreen() {
  const dispatch = useAppDispatch();

  const token = useAppSelector((state) => state.auth.token);
  const authUser = useAppSelector((state) => state.auth.user);

  const {
    data: profileFromApi,
    isLoading,
    error,
  } = useGetProfileQuery(undefined, {
    skip: !token,
  });

  const [
    updateProfile,
    { data: updatedProfile, isLoading: updating, error: updateError },
  ] = useUpdateProfileMutation();

  // Local form state
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [phone, setPhone] = useState("");

  useEffect(() => {
    const src = profileFromApi ?? authUser ?? {};
    setFirstName(src.first_name ?? "");
    setLastName(src.last_name ?? "");
    setEmail(src.email ?? "");
    setMobile(src.mobile ?? "");
    setPhone(src.phone ?? "");
  }, [profileFromApi, authUser]);

  useEffect(() => {
    if (profileFromApi) {
      console.log("PROFILE DATA:", JSON.stringify(profileFromApi, null, 2));
    }
    if (updatedProfile) {
      console.log(
        "UPDATED PROFILE DATA:",
        JSON.stringify(updatedProfile, null, 2)
      );
    }
    if (error) {
      console.log("PROFILE ERROR:", JSON.stringify(error, null, 2));
    }
    if (updateError) {
      console.log(
        "UPDATE PROFILE ERROR:",
        JSON.stringify(updateError, null, 2)
      );
    }
  }, [profileFromApi, updatedProfile, error, updateError]);

  const handleUpdate = async () => {
    if (!token) {
      Alert.alert("Not logged in", "Please login or sign up first.");
      return;
    }

    try {
      const resp = await updateProfile({
        first_name: firstName,
        last_name: lastName,
        mobile,
        phone,
      }).unwrap();

      dispatch(setCredentials({ token, user: resp }));

      Alert.alert("Success", "Profile updated!");
      console.log("UPDATE PROFILE SUCCESS:", JSON.stringify(resp, null, 2));
    } catch (err) {
      Alert.alert("Update failed", "See terminal logs for details.");
      console.log(
        "UPDATE PROFILE ERROR (caught):",
        JSON.stringify(err, null, 2)
      );
    }
  };

  if (!token) {
    return (
      <View style={[styles.container, { justifyContent: "center" }]}>
        <Text style={styles.title}>User Profile</Text>
        <Text style={{ color: "red", marginTop: 8 }}>
          You are not logged in. Please login or sign up first.
        </Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>User Profile</Text>

      {isLoading && <Text>Loading profile...</Text>}

      {!!error && (
        <Text style={{ color: "red", marginBottom: 8 }}>
          Profile error. Check logs.
        </Text>
      )}

      <TextInput
        style={styles.input}
        placeholder="First Name"
        value={firstName}
        onChangeText={setFirstName}
      />
      <TextInput
        style={styles.input}
        placeholder="Last Name"
        value={lastName}
        onChangeText={setLastName}
      />
      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
      />
      <TextInput
        style={styles.input}
        placeholder="Mobile"
        value={mobile}
        onChangeText={setMobile}
        keyboardType="phone-pad"
      />
      <TextInput
        style={styles.input}
        placeholder="Phone"
        value={phone}
        onChangeText={setPhone}
        keyboardType="phone-pad"
      />

      <TouchableOpacity
        style={[
          styles.primaryButton,
          (isLoading || updating) && { opacity: 0.6 },
        ]}
        onPress={handleUpdate}
        disabled={isLoading || updating}
      >
        <Text style={styles.primaryButtonText}>
          {updating ? "Updating..." : "Update Profile"}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  title: { fontSize: 18, fontWeight: "bold", marginBottom: 12 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 4,
    padding: 10,
    marginBottom: 10,
  },
  primaryButton: {
    backgroundColor: "#0A84FF",
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 8,
  },
  primaryButtonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },
});
