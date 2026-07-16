import React from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface User {
  name: string;
  email: string;
}

export interface RegisterUserProps {
  name: string;
  email: string;
  password: string;
}

export interface LoginUserProps {
  email: string;
  password: string;
}

export interface AuthContextType {
  user: User | null;
  setUser: React.Dispatch<React.SetStateAction<User | null>>;
  loading: boolean;
  setLoading: React.Dispatch<React.SetStateAction<boolean>>;
  login: (
    props: LoginUserProps,
  ) => Promise<{ success: boolean; error?: string }>;
  logout: () => Promise<void>;
  register: (
    props: RegisterUserProps,
  ) => Promise<{ success: boolean; error?: string }>;
}

interface AuthProviderProps {
  children: React.ReactNode;
}

export const AuthContext = React.createContext<AuthContextType | null>(null);

export const useAuth = () => {
  const context = React.useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// AsyncStorage Keys
const USER_KEY = 'USER_KEY';
const SESSION_KEY = 'SESSION_KEY';

const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = React.useState<User | null>(null);
  const [loading, setLoading] = React.useState(true);

  // Check if a session already exists in AsyncStorage
  React.useEffect(() => {
    const restoreSession = async () => {
      try {
        const savedUser = await AsyncStorage.getItem(SESSION_KEY);
        if (savedUser) {
          setUser(JSON.parse(savedUser));
        }
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };
    restoreSession();
  }, []);

  const getUsers = async () => {
    const res = await AsyncStorage.getItem(USER_KEY);
    return res ? JSON.parse(res) : [];
  };

  const register = React.useCallback(
    async ({ name, email, password }: RegisterUserProps) => {
      if (!name || !email || !password) {
        return { success: false, error: 'Please fill in all required field' };
      }
      if (password.length < 6) {
        return {
          success: false,
          error: 'Password must be at least 6 characters.',
        };
      }

      // Check is the email registered
      const users = await getUsers();
      const userIsExist = users.find(
        (u: any) => u.email.toLowerCase() === email.toLowerCase(),
      );
      if (userIsExist) {
        return {
          success: false,
          error: 'An account with this email already exists.',
        };
      }

      const newUser = { name, email, password };
      const updatedUser = [...users, newUser];
      await AsyncStorage.setItem(USER_KEY, JSON.stringify(updatedUser));

      const sessionUser = { name, email };
      await AsyncStorage.setItem(SESSION_KEY, JSON.stringify(sessionUser));
      setUser(sessionUser);

      return { success: true };
    },
    [setUser],
  );

  const login = React.useCallback(
    async ({ email, password }: LoginUserProps) => {
      if (!email || !password) {
        return { success: false, error: 'Email and password are required.' };
      }

      const users = await getUsers();
      const matchUser = users.find(
        (u: any) =>
          u.email.toLowerCase() === email.toLowerCase() &&
          u.password === password,
      );
      if (!matchUser) {
        return { success: false, error: 'Incorrect email or password' };
      }

      const sessionUser = { name: matchUser.name, email: matchUser.email };
      await AsyncStorage.setItem(SESSION_KEY, JSON.stringify(sessionUser));
      setUser(sessionUser);

      return { success: true };
    },
    [setUser],
  );

  const logout = React.useCallback(async () => {
    await AsyncStorage.removeItem(SESSION_KEY);
    setUser(null);
  }, [setUser]);

  const contextValue = React.useMemo(
    () => ({
      user,
      setUser,
      loading,
      setLoading,
      login,
      logout,
      register,
    }),
    [user, setUser, loading, setLoading, login, logout, register],
  );

  return (
    <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>
  );
};

export default AuthProvider;
