import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBmBYhzMu3Vr2cOXeN32si1KTzvPJWFwC0",
  authDomain: "factoryflow-system.firebaseapp.com",
  projectId: "factoryflow-system",
  storageBucket: "factoryflow-system.firebasestorage.app",
  messagingSenderId: "101909041176",
  appId: "1:101909041176:web:fa68fa90377ec36212336d",
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);

export default app;
