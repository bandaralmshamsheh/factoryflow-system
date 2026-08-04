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

  return (
    <ProductionContext.Provider
      value={{
        entries,
        addEntry,
      }}
    >
      {children}
    </ProductionContext.Provider>
  );
}

export default ProductionProvider;
