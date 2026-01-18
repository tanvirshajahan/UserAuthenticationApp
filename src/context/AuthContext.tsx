import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface User{
  name:string ;
  email:string ;
  password?:string ;
}
interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<AuthResult>;
  signup: (name: string, email: string, password: string) => Promise<AuthResult>;
  logout: () => void;
}


interface AuthResult {
  success: boolean;
  message?: string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  useEffect(() => {
      const checkUser = async () => {
        const storedUser = await AsyncStorage.getItem('currentUser');
        if (storedUser) {
          setUser(JSON.parse(storedUser));
        }
      };
      checkUser();
  }, []);

    const login = async (email: string, password: string): Promise<AuthResult> => {
      const usersJSON = await AsyncStorage.getItem('users');
      const users = usersJSON ? JSON.parse(usersJSON) : [];

      const normalizedEmail = email.trim().toLowerCase();

      const foundUser = users.find(
        (u: User) =>
          u.email.toLowerCase() === normalizedEmail &&
          u.password === password
      );

      if (!foundUser) {
        return {
          success: false,
          message: 'Email or password is incorrect',
        };
      }

      await AsyncStorage.setItem('currentUser', JSON.stringify(foundUser));
      setUser(foundUser);

      return { success: true };
    };

    const signup = async (
      name: string,
      email: string,
      password: string
      ): Promise<AuthResult> => {
      const usersJSON = await AsyncStorage.getItem('users');
      console.log('usersJSON',usersJSON)
      const users = usersJSON ? JSON.parse(usersJSON) : [];
      const normalizedEmail = email.trim().toLowerCase();

      const exists = users.find(
        (u: User) => u.email.toLowerCase() === normalizedEmail
      );
      if (exists) {
                console.log('normalizedEmail1',normalizedEmail)

        return {
          success: false,
          message: 'Email already exists',
        };
      }else{
        console.log('normalizedEmail',normalizedEmail)
      }

      const newUser = { normalizedEmail, email, password };
      users.push(newUser);

      await AsyncStorage.setItem('users', JSON.stringify(users));
      return { success: true };
    };


  const logout = async() => {
    setUser(null);
    // await AsyncStorage.clear();
    await AsyncStorage.removeItem('currentUser')
  }

  return (
    <AuthContext.Provider value={{ user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};