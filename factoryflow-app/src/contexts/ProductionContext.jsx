import { createContext, useEffect, useState } from "react";
import { collection, addDoc, onSnapshot } from "firebase/firestore";
import { db } from "../firebase";

export const ProductionContext = createContext();

function ProductionProvider({ children }) {
  const [entries, setEntries] = useState([]);

  useEffect(() => {
    const unsubscribe = onSnapshot(
      collection(db, "productionEntries"),
      (snapshot) => {
        const data = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        setEntries(data);
      }
    );

    return () => unsubscribe();
  }, []);

  const addEntry = async (entry) => {
    await addDoc(
      collection(db, "productionEntries"),
      {
        ...entry,
        createdAt: new Date().toISOString(),
      }
    );
  };

  const todayEntries = entries.filter((entry) => {
    if (!entry.createdAt) return false;

    const entryDate = new Date(entry.createdAt);
    const today = new Date();

    return (
      entryDate.getDate() === today.getDate() &&
      entryDate.getMonth() === today.getMonth() &&
      entryDate.getFullYear() ===
        today.getFullYear()
    );
  });

  return (
    <ProductionContext.Provider
      value={{
        entries,
        todayEntries,
        addEntry,
      }}
    >
      {children}
    </ProductionContext.Provider>
  );
}

export default ProductionProvider;
