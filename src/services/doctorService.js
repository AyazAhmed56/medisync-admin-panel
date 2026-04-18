import { db } from "../firebase/firebase";
import { collection, getDocs, doc, updateDoc } from "firebase/firestore";

const doctorRef = collection(db, "medical_staff"); // ✅ FIXED

export const getAllDoctors = async () => {
  const snapshot = await getDocs(doctorRef);

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
};

export const updateDoctorStatus = async (id, status) => {
  const ref = doc(db, "medical_staff", id);

  await updateDoc(ref, {
    status: status,
    isVerified: status === "approved", // 🔥 IMPORTANT for your schema
  });
};
