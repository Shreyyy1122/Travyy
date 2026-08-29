import {
  createContext,
  useEffect,
  useState,
} from "react";

import type {
  AuthContextType,
  StoredUser,
  User,
} from "../types/auth.types";

export const AuthContext =
  createContext<AuthContextType | null>(null);

const USERS_KEY = "travyy_users";

const SESSION_KEY = "travyy_current_user";

export function AuthProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [user, setUser] =
    useState<User | null>(null);

  const [loading, setLoading] =
    useState(true);

  /* ==========================================
     LOAD SESSION
  ========================================== */

  useEffect(() => {
    const savedUser =
      localStorage.getItem(SESSION_KEY);

    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch {
        localStorage.removeItem(SESSION_KEY);
      }
    }

    setLoading(false);
  }, []);

  /* ==========================================
     LOGIN
  ========================================== */

  async function login(
    email: string,
    password: string
  ) {
    const storedUsers =
      localStorage.getItem(USERS_KEY);

    const users: StoredUser[] =
      storedUsers
        ? JSON.parse(storedUsers)
        : [];

    const existingUser = users.find(
      (item) =>
        item.email.toLowerCase() ===
        email.toLowerCase()
    );

    if (!existingUser) {
      return {
        success: false,
        message:
          "No account found with this email.",
      };
    }

    if (
      existingUser.password !== password
    ) {
      return {
        success: false,
        message: "Incorrect password.",
      };
    }

    const sessionUser: User = {
      id: existingUser.id,
      name: existingUser.name,
      email: existingUser.email,
    };

    localStorage.setItem(
      SESSION_KEY,
      JSON.stringify(sessionUser)
    );

    setUser(sessionUser);

    return {
      success: true,
    };
  }

  /* ==========================================
     SIGNUP
  ========================================== */

  async function signup(
    name: string,
    email: string,
    password: string
  ) {
    const storedUsers =
      localStorage.getItem(USERS_KEY);

    const users: StoredUser[] =
      storedUsers
        ? JSON.parse(storedUsers)
        : [];

    const alreadyExists = users.some(
      (item) =>
        item.email.toLowerCase() ===
        email.toLowerCase()
    );

    if (alreadyExists) {
      return {
        success: false,
        message:
          "An account already exists with this email.",
      };
    }

    const newUser: StoredUser = {
      id: crypto.randomUUID(),
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password,
    };

    users.push(newUser);

    localStorage.setItem(
      USERS_KEY,
      JSON.stringify(users)
    );

    const sessionUser: User = {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
    };

    localStorage.setItem(
      SESSION_KEY,
      JSON.stringify(sessionUser)
    );

    setUser(sessionUser);

    return {
      success: true,
    };
  }

  /* ==========================================
     LOGOUT
  ========================================== */

  function logout() {
    localStorage.removeItem(SESSION_KEY);

    setUser(null);
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        signup,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}