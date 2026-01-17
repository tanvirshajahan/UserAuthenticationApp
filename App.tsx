/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { StyleSheet, useColorScheme, View } from 'react-native';
import Login from './src/screens/Auth/LoginScreen';
import { AuthProvider, useAuth } from './src/context/AuthContext';
import AppStack from './src/navigators/AppStack';
import AuthStack from './src/navigators/AuthStack';
import { SafeAreaProvider } from "react-native-safe-area-context";
import { navigationRef } from './src/navigators/RootNavigator'; // adjust path


const RootNavigation = () => {
  const { user } = useAuth(); // check user is logged in or not
  return (
    <NavigationContainer ref={navigationRef}>
      {user ? <AppStack /> : <AuthStack />}
    </NavigationContainer>
  );
};


function App() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <RootNavigation/>
      </AuthProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
