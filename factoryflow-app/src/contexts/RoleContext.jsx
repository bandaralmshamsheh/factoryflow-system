import { createContext, useContext, useEffect, useState } from "react";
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
      if (!user) {
        setRole(null);
        setLoading(false);
        return;
      }

      const docRef = doc(db, "users", user.email);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        setRole(docSnap.data().role);
      }

      setLoading(false);
    };

    loadRole();
  }, [user]);

  return (
    <RoleContext.Provider value={{ role }}>
      {!loading && children}
    </RoleContext.Provider>
  );
}

export default RoleProvider;
