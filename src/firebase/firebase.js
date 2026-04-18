// Import SDK
import { initializeApp } from "firebase/app";

// Services (add more later if needed)
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";

// Your config
const firebaseConfig = {
  apiKey: "AIzaSyBKrUTk7QrNSV3MMIu6k533ECn8zGqAiWI",
  authDomain: "medisync-738eb.firebaseapp.com",
  projectId: "medisync-738eb",
  storageBucket: "medisync-738eb.firebasestorage.app",
  messagingSenderId: "976832560469",
  appId: "1:976832560469:web:c78a31d2ff87fb646783dc",
  measurementId: "G-FFBH5CDFE2",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export services
export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);
