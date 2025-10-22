import { useAuth } from '@/libs/auth-context';
import { Redirect, useRouter } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, StyleSheet, View } from 'react-native';
import { Button, Text, TextInput, useTheme } from 'react-native-paper';

const AuthScreen = () => {
  const [isSignUp, setIsSignUp] = useState<boolean>(false);
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [error, setError] = useState<string | null>('');

  const theme = useTheme();

  const { signIn, signUp, user } = useAuth();

  const router = useRouter();

  const handleAuth = async () => {
    if (!email || !password) {
      setError('Please enter both email and password');
      return;
    }

    if (password.length < 6) {
      setError('Passwords must be at least 6 characters long.');
      return;
    }

    setError(null);

    if (isSignUp) {
      const error = await signUp(email, password);
      if (error) {
        setError(error);
        return;
      }
    } else {
      const error = await signIn(email, password);
      if (error) {
        setError(error);
        return;
      }

      router.replace('/');
    }
    try {
    } catch (error) {}
  };

  const toggleAuthMode = () => {
    setIsSignUp(!isSignUp);
  };

  if (user) {
    return <Redirect href="/(tabs)" />;
  }
  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <View style={styles.content}>
        <Text style={styles.title} variant="headlineMedium">
          {isSignUp
            ? 'Create an account'
            : 'Welcome back! Log in to your account'}
        </Text>
        <TextInput
          aria-label="Email"
          autoCapitalize="none"
          keyboardType="email-address"
          placeholder="Email"
          mode="outlined"
          style={styles.input}
          onChangeText={setEmail}
        />
        <TextInput
          aria-label="Password"
          secureTextEntry
          placeholder="Password"
          mode="outlined"
          style={styles.input}
          onChangeText={setPassword}
        />

        {error && <Text style={{ color: theme.colors.error }}> {error}</Text>}

        <Button mode="contained" onPress={handleAuth} style={styles.button}>
          {isSignUp ? 'Sign Up' : 'Log In'}
        </Button>
        <Button
          mode="text"
          onPress={() => {
            toggleAuthMode();
          }}
          style={styles.switchModeButton}
        >
          {isSignUp
            ? 'Already have an account? Log In'
            : "Don't have an account? Sign Up"}
        </Button>
      </View>
    </KeyboardAvoidingView>
  );
};

export default AuthScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    flex: 1,
    padding: 16,
    justifyContent: 'center',
  },
  title: {
    textAlign: 'center',
    marginBottom: 24,
  },
  input: {
    marginBottom: 16,
  },
  button: {
    marginTop: 8,
  },
  switchModeButton: {
    marginTop: 16,
  },
});
