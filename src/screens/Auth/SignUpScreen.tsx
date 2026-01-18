import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  ScrollView,
  Keyboard,
} from 'react-native';
import CustomTextInput from '../../components/CustomTextInput';
import CustomButton from '../../components/CustomButton';
import LoadingScreenComponent from '../../components/LoadingScreen';
import { useAuth } from '../../context/AuthContext';
import { validateEmail, validatePassword } from '../../utils/Helper';
import { navigate } from '../../navigators/RootNavigator';
import { useNavigation } from '@react-navigation/native';
import CustomAlert from '../../components/CustomAlert';

const SignUpScreen = () => {
  const { signup } = useAuth();
  const navigation = useNavigation();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [confirmPasswordError, setConfirmPasswordError] = useState('');
  const [showSuccessAlert, setShowSuccessAlert] = useState(false);
  const [alert, setAlert] = useState({
    visible: false,
    title: '',
    message: '',
  });

  const clear = () => {
    setName('');
    setEmail('');
    setPassword('');
    setConfirmPassword('');
  };

  const handleSignUp = async () => {
    Keyboard.dismiss();
    setIsLoading(true);

    try {
      const result = await signup(name, email, password);

      if (result.success) {
        setShowSuccessAlert(true);
      } else {
        setAlert({
          visible: true,
          title: 'Sign Up Failed',
          message: result.message || 'Something went wrong',
        });
      }
    } catch (error) {
      console.log('Signup error', error);
      setAlert({
        visible: true,
        title: 'Error',
        message: 'Unexpected error occurred. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleEmailBlur = () => {
    setEmailError(validateEmail(email) ? '' : 'Please enter a valid email address.');
  };
  const handlePasswordBlur = () => {
    setPasswordError(validatePassword(password) ? '' : 'Password should be 6 digit minimum.');
  };
  const handleConfirmPasswordBlur = () => {
    setConfirmPasswordError(password === confirmPassword ? '' : 'Confirm Password should match Password');
  };

  const validateSignup = () => {
    return (
      !name.trim() ||
      !email.trim() ||
      !password ||
      password.length < 6 ||
      password !== confirmPassword ||
      !validateEmail(email) ||
      !validatePassword(password)
    );
  };

  return isLoading ? (
    <LoadingScreenComponent />
  ) : (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 80 : 0}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.container}
        >
          <Text style={styles.appTitle}>Auth App</Text>
          <Text style={styles.title}>Create Account</Text>

          <CustomTextInput
            placeholder="Name"
            label="Name"
            value={name}
            onChangeText={setName}
            style={styles.input}
          />

          <CustomTextInput
            placeholder="Email"
            label="Email"
            value={email}
            onChangeText={setEmail}
            onBlur={handleEmailBlur}
            autoCapitalize="none"
            keyboardType="email-address"
            style={styles.input}
          />
          {emailError !== '' && <Text style={styles.error}>{emailError}</Text>}

          <CustomTextInput
            placeholder="Password"
            label="Password"
            value={password}
            onChangeText={setPassword}
            onBlur={handlePasswordBlur}
            isPassword
            style={styles.input}
          />
          {passwordError !== '' && <Text style={styles.error}>{passwordError}</Text>}

          <CustomTextInput
            placeholder="Confirm Password"
            label="Confirm Password"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            onBlur={handleConfirmPasswordBlur}
            isPassword
            style={styles.input}
          />
          {confirmPasswordError !== '' && <Text style={styles.error}>{confirmPasswordError}</Text>}

          <CustomButton
            title="Sign Up"
            onPress={handleSignUp}
            disabled={validateSignup()}
            style={styles.signUpButton}
          />

          <CustomButton
            buttonType="cancel"
            title="Cancel"
            onPress={() => navigation.goBack()}
            style={styles.cancelButton}
          />
        </ScrollView>
      </TouchableWithoutFeedback>

      <CustomAlert
        visible={showSuccessAlert}
        title="Success"
        message="Sign up successful. Please proceed to login."
        onConfirm={() => {
          setShowSuccessAlert(false);
          clear();
          navigate('Login', { presetEmail: email });
        }}
      />

      <CustomAlert
        visible={alert.visible}
        title={alert.title}
        message={alert.message}
        onConfirm={() => setAlert({ ...alert, visible: false })}
      />
    </KeyboardAvoidingView>
  );
};

export default SignUpScreen;

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 24,
    backgroundColor: '#f2f5f8', // subtle grey background
  },
  appTitle: {
    fontSize: 32,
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
  signUpButton: {
    backgroundColor: '#2b49f0',
    borderRadius: 12,
    paddingVertical: 14,
    marginTop: 12,
    marginBottom: 12,
  },
  cancelButton: {
    backgroundColor: '#d0d0d0',
    borderRadius: 12,
    paddingVertical: 14,
  },
});
