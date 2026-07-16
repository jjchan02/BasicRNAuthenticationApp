# Basic React Native Authentication App

A lightweight, robust React Native application built with **TypeScript** that demonstrates a clean, production-ready authentication flow. The application features user registration with live validation, secure state management, custom inputs, dynamic keyboard handling, and responsive layouts designed for both iOS and Android.

---

## 🚀 Features

- **Secure Authentication Flow:** Handled seamlessly via `AuthContext` with support for user registration, dynamic sign-in status, and standard logouts.
- **Robust Register Validation:**
  - Protects against empty text inputs.
  - Performs regular expression (regex) checks for valid email formats (`user@domain.com`).
  - Enforces a minimum password length of 6 characters.
  - Validates password matches against "Confirm Password".
- **Component-Driven Architecture:** Modulized components like `<PrimaryButton />`, `<CustomInput />`, and `<ErrorText />` which use strict TypeScript interfaces (e.g., `StyleProp<ViewStyle>` & `StyleProp<TextStyle>`) for type safety and easy styling.

---

## 🛠️ Tech Stack & Dependencies

- **Framework:** React Native
- **Language:** TypeScript
- **Navigation:** React Navigation (Stack / Native Stack)
- **Layout Utilities:** `react-native-safe-area-context`
- **State Management:** React Context API (`AuthContext`)

---

## 📦 Getting Started & Setup

Follow these steps to run the application locally on your simulator or physical device.

### 1. Prerequisites

Make sure you have Node.js and the React Native/Expo CLI environment configured on your system.

- **Node.js** (v22 or higher recommended)
- **npm** or **Yarn**

### 2. Clone the Repository

```bash
git clone [https://github.com/jjchan02/BasicRNAuthenticationApp.git](https://github.com/jjchan02/BasicRNAuthenticationApp.git)
cd BasicRNAuthenticationApp
```

### 3. Install Dependencies

Install all required package in package.json

```bash
npm install
```

### 4. Run the App

Start the app with below command

```bash
npm run android
```
