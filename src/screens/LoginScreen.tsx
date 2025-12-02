import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Alert,
  TouchableOpacity,
} from 'react-native';
import { useAppDispatch } from '../app/hooks';
import { setCredentials } from '../features/auth/authSlice';

interface Props {
  goToSignUp: () => void;
}

export default function LoginScreen({ goToSignUp }: Props) {
  const dispatch = useAppDispatch();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isPressed, setIsPressed] = useState(false);
  const [isSecondaryPressed, setIsSecondaryPressed] = useState(false);
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const handleLogin = () => {
    if (!email || !password) {
      Alert.alert('Both fields are required.');
      return;
    }

    setIsLoggingIn(true);

    setTimeout(() => {
      dispatch(
        setCredentials({
          token: 'dummy-token',
          user: { email },
        }),
      );
      setIsLoggingIn(false);
      Alert.alert('Success', 'Logged in!');
    }, 700);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome Back</Text>
      <TextInput
        style={styles.input}
        placeholder="Email"
        onChangeText={setEmail}
      />
      <TextInput
        style={styles.input}
        placeholder="Password"
        secureTextEntry
        onChangeText={setPassword}
      />
      <TouchableOpacity
        style={[styles.primaryButton, isPressed && styles.primaryButtonPressed]}
        onPressIn={() => setIsPressed(true)}
        onPressOut={() => setIsPressed(false)}
        onPress={handleLogin}
        disabled={isLoggingIn}
      >
        <Text style={styles.primaryButtonText}>
          {isLoggingIn ? 'Logging in...' : 'Login'}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[
          styles.secondaryButton,
          isSecondaryPressed && styles.secondaryButtonPressed,
        ]}
        onPressIn={() => setIsSecondaryPressed(true)}
        onPressOut={() => setIsSecondaryPressed(false)}
        onPress={goToSignUp}
      >
        <Text style={styles.secondaryButtonText}>CREATE NEW ACCOUNT</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 30, flex: 1, justifyContent: 'center' },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 5,
    marginBottom: 10,
  },
  primaryButton: {
    backgroundColor: '#0A84FF',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 12,
  },
  primaryButtonPressed: {
    backgroundColor: '#005bb7',
  },
  primaryButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },

  secondaryButton: {
    backgroundColor: 'white',
    borderWidth: 2,
    borderColor: '#0A84FF',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 12,
  },
  secondaryButtonPressed: {
    backgroundColor: '#E8F1FF',
  },
  secondaryButtonText: {
    color: '#0A84FF',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
