import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Keyboard,
  TouchableWithoutFeedback,
  TouchableOpacity,
} from 'react-native';
import CustomTextInput from '../../components/CustomTextInput';
import CustomButton from '../../components/CustomButton';
import LoadingScreenComponent from '../../components/LoadingScreen';
import CustomAlert from '../../components/CustomAlert';
import { useAuth } from '../../context/AuthContext';
import { validateEmail, validatePassword } from '../../utils/Helper';
import { navigate } from '../../navigators/RootNavigator';

const Login = () => {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [alert, setAlert] = useState({
    visible: false,
    title: '',
    message: '',
  });

  const handleLogin = async () => {
    setIsLoading(true);
    const result = await login(email, password);
    setIsLoading(false);

    if (!result.success) {
      setAlert({
        visible: true,
        title: 'Login Failed',
        message: result.message || 'Something went wrong',
      });
    }
  };

  const handleEmailBlur = () => {
    if (!validateEmail(email)) {
      setEmailError('Please enter a valid email address.');
    } else {
      setEmailError('');
    }
  };

  const handlePasswordBlur = () => {
    if (!validatePassword(password)) {
      setPasswordError('Password should be 6 digit minimum.');
    } else {
      setPasswordError('');
    }
  };

  return isLoading ? (
    <LoadingScreenComponent />
  ) : (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 80 : 0}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <ScrollView
          contentContainerStyle={styles.container}
          keyboardShouldPersistTaps="handled"
        >
          <Text style={styles.appTitle}>Auth App</Text>
          <Text style={styles.title}>Welcome Back</Text>

          <CustomTextInput
            placeholder="Email"
            value={email}
            label="Email"
            onChangeText={setEmail}
            autoCapitalize="none"
            onBlur={handleEmailBlur}
            keyboardType="email-address"
            style={styles.input}
          />
          {emailError !== '' && (
            <Text style={styles.error}>{emailError}</Text>
          )}

          <CustomTextInput
            placeholder="Password"
            value={password}
            label="Password"
            onChangeText={setPassword}
            onBlur={handlePasswordBlur}
            isPassword
            style={styles.input}
          />
          {passwordError !== '' && (
            <Text style={styles.error}>{passwordError}</Text>
          )}

          <CustomButton
            title="Login"
            disabled={password.length < 6 || email === ''}
            onPress={handleLogin}
            style={styles.loginButton}
          />

          <TouchableOpacity onPress={() => navigate('SignUp')}>
            <Text style={styles.subtitle}>
              Don't have an account? <Text style={styles.signupLink}>Sign Up</Text>
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </TouchableWithoutFeedback>

      <CustomAlert
        visible={alert.visible}
        title={alert.title}
        message={alert.message}
        onConfirm={() => setAlert({ ...alert, visible: false })}
      />
    </KeyboardAvoidingView>
  );
};

export default Login;

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 24,
    backgroundColor: '#f2f5f8', // subtle light grey background
  },
  appTitle: {
    fontSize: 34,
    fontWeight: '700',
    marginBottom: 12,
    textAlign: 'center',
    color: '#1a1a1a',
  },
  title: {
    fontSize: 24,
    fontWeight: '500',
    marginBottom: 32,
    textAlign: 'center',
    color: '#3d3d3d',
  },
  input: {
    borderWidth: 1,
    borderColor: '#d0d0d0',
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
    color:'#000'
  },
  error: {
    color: '#ff4d4d',
    marginBottom: 8,
    marginLeft: 4,
    fontSize: 13,
  },
  loginButton: {
    backgroundColor: '#2b49f0',
    borderRadius: 12,
    paddingVertical: 14,
    marginTop: 12,
    marginBottom: 20,
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    color: '#3d3d3d',
  },
  signupLink: {
    color: '#2b49f0',
    fontWeight: '600',
  },
});
