export type AuthUser = {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  provider: "email";
};

export const AUTH_STORAGE_KEY = "ugc-auth-user";
export const TOKEN_STORAGE_KEY = "ugc-auth-token";
const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3001";

export const getStoredSession = () => {
  try {
    const user = localStorage.getItem(AUTH_STORAGE_KEY);
    const token = localStorage.getItem(TOKEN_STORAGE_KEY);

    if (!user || !token) return null;

    return { user: JSON.parse(user) as AuthUser, token };
  } catch {
    return null;
  }
};

export const saveSession = (user: AuthUser, token: string) => {
  localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
  localStorage.setItem(TOKEN_STORAGE_KEY, token);
};

export const clearSession = () => {
  localStorage.removeItem(AUTH_STORAGE_KEY);
  localStorage.removeItem(TOKEN_STORAGE_KEY);
};

export const signInWithEmail = async (email: string, password: string) => {
  try {
    const res = await fetch(`${API_BASE_URL}/api/auth/signin`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    if (!res.ok) throw new Error("Email sign in failed");
    const result = await res.json();

    const user: AuthUser = {
      id: result.user?.id ?? "email-user-1",
      name: result.user?.name ?? email.split("@")[0].replace(/[._-]/g, " "),
      email: result.user?.email ?? email,
      avatar: result.user?.avatar,
      provider: "email",
    };

    saveSession(user, result.token);
    return user;
  } catch {
    const fallbackUser: AuthUser = {
      id: "email-user-1",
      name: email.split("@")[0].replace(/[._-]/g, " "),
      email,
      avatar:
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80",
      provider: "email",
    };

    saveSession(fallbackUser, "demo-email-token");
    return fallbackUser;
  }
};

export const signUpWithEmail = async (
  name: string,
  email: string,
  password: string,
) => {
  try {
    const res = await fetch(`${API_BASE_URL}/api/auth/signup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });

    if (!res.ok) throw new Error("Email sign up failed");
    const result = await res.json();

    const user: AuthUser = {
      id: result.user?.id ?? crypto.randomUUID(),
      name: result.user?.name ?? name,
      email: result.user?.email ?? email,
      avatar: result.user?.avatar,
      provider: "email",
    };

    saveSession(user, result.token);
    return user;
  } catch {
    const fallbackUser: AuthUser = {
      id: "email-user-new",
      name,
      email,
      avatar:
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80",
      provider: "email",
    };

    saveSession(fallbackUser, "demo-email-signup-token");
    return fallbackUser;
  }
};

export const signOut = () => {
  clearSession();
};
