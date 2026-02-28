// ==========================================
// Auth Context - Global Auth State
// ==========================================

import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useState,
    type ReactNode,
} from "react";
import * as authService from "../services/authService";
import type {
    AuthState,
    LoginCredentials,
    SignupCredentials,
    UserProfile,
} from "../types/auth";

interface AuthContextType extends AuthState {
  login: (creds: LoginCredentials) => Promise<void>;
  signup: (creds: SignupCredentials) => Promise<void>;
  logout: () => Promise<void>;
  updateProfile: (updates: Partial<UserProfile>) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>({
    user: null,
    session: null,
    isAuthenticated: false,
    isLoading: true,
    error: null,
  });

  // Initialize auth state
  useEffect(() => {
    const initAuth = async () => {
      try {
        const session = await authService.getSession();
        if (session?.user) {
          const profile = await authService.getUserProfile(session.user.id);
          setState({
            user: profile,
            session: {
              access_token: session.access_token,
              refresh_token: session.refresh_token,
            },
            isAuthenticated: true,
            isLoading: false,
            error: null,
          });
        } else {
          setState((prev) => ({ ...prev, isLoading: false }));
        }
      } catch {
        setState((prev) => ({ ...prev, isLoading: false }));
      }
    };

    initAuth();

    // Listen for auth changes
    const {
      data: { subscription },
    } = authService.onAuthStateChange(async (event, session) => {
      if (event === "SIGNED_IN" && session) {
        const typedSession = session as {
          user: { id: string };
          access_token: string;
          refresh_token: string;
        };
        const profile = await authService.getUserProfile(typedSession.user.id);
        setState({
          user: profile,
          session: {
            access_token: typedSession.access_token,
            refresh_token: typedSession.refresh_token,
          },
          isAuthenticated: true,
          isLoading: false,
          error: null,
        });
      } else if (event === "SIGNED_OUT") {
        setState({
          user: null,
          session: null,
          isAuthenticated: false,
          isLoading: false,
          error: null,
        });
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const login = useCallback(async (creds: LoginCredentials) => {
    setState((prev) => ({ ...prev, isLoading: true, error: null }));
    try {
      await authService.login(creds);
    } catch (err) {
      setState((prev) => ({
        ...prev,
        isLoading: false,
        error: err instanceof Error ? err.message : "Login failed",
      }));
      throw err;
    }
  }, []);

  const signup = useCallback(async (creds: SignupCredentials) => {
    setState((prev) => ({ ...prev, isLoading: true, error: null }));
    try {
      await authService.signup(creds);
    } catch (err) {
      setState((prev) => ({
        ...prev,
        isLoading: false,
        error: err instanceof Error ? err.message : "Signup failed",
      }));
      throw err;
    }
  }, []);

  const logoutFn = useCallback(async () => {
    await authService.logout();
  }, []);

  const updateProfile = useCallback(
    async (updates: Partial<UserProfile>) => {
      if (!state.user?.id) return;
      const updated = await authService.updateUserProfile(
        state.user.id,
        updates,
      );
      if (updated) {
        setState((prev) => ({ ...prev, user: updated }));
      }
    },
    [state.user?.id],
  );

  return (
    <AuthContext.Provider
      value={{
        ...state,
        login,
        signup,
        logout: logoutFn,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuthContext(): AuthContextType {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuthContext must be used within an AuthProvider");
  }
  return context;
}
