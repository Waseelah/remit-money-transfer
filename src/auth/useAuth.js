// The signed-in Firebase user ({ user, loading }), provided by <AuthProvider>.
import { createContext, useContext } from "react";

export const AuthContext = createContext({ user: null, loading: true });

export const useAuth = () => useContext(AuthContext);
