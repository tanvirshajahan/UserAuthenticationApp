# React Native Auth App

A simple mobile authentication app built with React Native. It includes login, signup, and home screens with basic User authentication and validation state persistence using AsyncStorage.

---

## ✨ Features

- Login & Signup functionality
- Error validation for email format, password length, existing email and missing fields.
- Navigation between Login, Signup, and Home screens
- Auth state persists after app restart
- Logout functionality
- Homepage with static button for better UI look.
- Password visibility toggle (eye icon)

---

## 📱 Screens

### 1. Login Screen

### 2. Signup Screen

### 3. Home Screen

---

## 🔐 Auth Persistence

- Uses **AsyncStorage** to store:
  - Registered users list
  - Currently logged-in user
- On app launch, the stored user is restored if available

---

## 🧭 Navigation

- Built with **React Navigation**
  - Login
  - Signup
  - Home
---

## 🚀 Getting Started

1. npm install

2. npx react-native run-android
# or
npx react-native run-ios
if ios cant run, need to open xcode and build app and run it.

bundle exec pod install - this would be helpful.


Packages Used
@react-navigation/native

@react-navigation/native-stack

@react-native-async-storage/async-storage


Author
Developed by Tanvir Ali


---
## Screenshots
![App Screenshot](./src/assets/HomeScreen.jpg)
![App Screenshot](./src/assets/LoginScreen.jpg)
![App Screenshot](./src/assets/SignupScreen.jpg)


---








