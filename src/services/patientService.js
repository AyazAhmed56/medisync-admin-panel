import { db } from "../firebase/firebase";
import { collection, getDocs } from "firebase/firestore";

export const getPatients = async () => {
  const snapshot = await getDocs(collection(db, "users"));
  return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
};
