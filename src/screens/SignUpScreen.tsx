import React, { useState, useEffect } from 'react';
import {
  Text,
  TextInput,
  StyleSheet,
  Alert,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { useSignUpMutation } from '../api/authApi';
import { useAppDispatch } from '../app/hooks';
import { setCredentials } from '../features/auth/authSlice';

interface Props {
  goToLogin: () => void;
}

export default function SignUpScreen({ goToLogin }: Props) {
  const dispatch = useAppDispatch();
  const [signUp, { data, error, isLoading }] = useSignUpMutation();

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [isPressed, setIsPressed] = useState(false);
  const [isSecondaryPressed, setIsSecondaryPressed] = useState(false);

  useEffect(() => {
    if (data) console.log('SIGN UP SUCCESS:', JSON.stringify(data, null, 2));
    if (error) console.log('SIGN UP ERROR:', JSON.stringify(error, null, 2));
  }, [data, error]);

  const handleSignUp = async () => {
    if (!password || password.length < 8) {
      Alert.alert('Password must be at least 8 characters.');
      return;
    }

    try {
      const response = await signUp({
        first_name: firstName,
        last_name: lastName,
        email,
        mobile,
        phone,
        password,
      }).unwrap();

      const token = (response as any).token ?? null;
      dispatch(setCredentials({ token, user: response }));

      Alert.alert('Success!', 'Account created. Logging in...');
    } catch (err) {
      Alert.alert('Sign Up Failed', 'Check terminal logs for error details.');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Create Account</Text>
      <TextInput
        style={styles.input}
        placeholder="First Name"
        onChangeText={setFirstName}
      />
      <TextInput
        style={styles.input}
        placeholder="Last Name"
        onChangeText={setLastName}
      />
      <TextInput
        style={styles.input}
        placeholder="Email"
        onChangeText={setEmail}
      />
      <TextInput
        style={styles.input}
        placeholder="Mobile"
        onChangeText={setMobile}
      />
      <TextInput
        style={styles.input}
        placeholder="Phone"
        onChangeText={setPhone}
      />
      <TextInput
        style={styles.input}
        placeholder="Password (min 8 chars)"
        secureTextEntry
        onChangeText={setPassword}
      />
      <TouchableOpacity
        style={[
          styles.primaryButton,
          isPressed && styles.primaryButtonPressed,
        ]}
        onPressIn={() => setIsPressed(true)}
        onPressOut={() => setIsPressed(false)}
        onPress={handleSignUp}
        disabled={isLoading}
      >
        <Text style={styles.primaryButtonText}>
          {isLoading ? 'Signing up...' : 'Sign Up'}
        </Text>
      </TouchableOpacity>
      
      <TouchableOpacity
        style={[
          styles.secondaryButton,
          isSecondaryPressed && styles.secondaryButtonPressed,
        ]}
        onPressIn={() => setIsSecondaryPressed(true)}
        onPressOut={() => setIsSecondaryPressed(false)}
        onPress={goToLogin}
      >
        <Text style={styles.secondaryButtonText}>Already have an account? Login</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 20 },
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
