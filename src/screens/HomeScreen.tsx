import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import PrimaryButton from '../components/PrimaryButton';

function HomeScreen() {
  const insets = useSafeAreaInsets();
  const { user, logout } = useAuth();

  return (
    <View
      style={[
        styles.container,
        { paddingTop: insets.top + 20, paddingBottom: insets.bottom },
      ]}
    >
      <Text style={styles.title}>Welcome, </Text>
      <Text>{user?.name}</Text>
      <Text>{user?.email}</Text>
      <PrimaryButton
        label="Logout"
        onPress={logout}
        buttonStyle={styles.logoutBtn}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    paddingHorizontal: 20,
  },
  title: {
    fontWeight: 'bold',
    fontSize: 20,
  },
  name: {
    fontSize: 14,
  },
  email: {
    fontSize: 14,
  },
  logoutBtn: {
    marginTop: 'auto',
  },
});

export default HomeScreen;
