import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase";
import { AuthContext } from "./AuthContext";

export const RoleContext = createContext();

function RoleProvider({ children }) {
  const { user } = useContext(AuthContext);

  const [role, setRole] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadRole = async () => {
      try {
        if (!user) {
          setRole(null);
          setLoading(false);
          return;
        }

        const docRef = doc(
          db,
          "users",
          user.email
        );

        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          setRole(docSnap.data().role);
        } else {
          setRole(null);
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    loadRole();
  }, [user]);

  if (loading) {
    return (
      <div
        style={{
          minHeight: "100vh",
          background: "#0f172a",
          color: "white",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          fontSize: "20px",
          fontWeight: "600",
        }}
      >
        Loading Role...
      </div>
    );
  }

  return (
    <RoleContext.Provider
      value={{
        role,
      }}
    >
      {children}
    </RoleContext.Provider>
  );
}

export default RoleProvider;
