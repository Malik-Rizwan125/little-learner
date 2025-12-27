import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc, serverTimestamp } from "firebase/firestore";

const firebaseConfig = {
  apiKey: process.env.FIREBASE_API_KEY,
  authDomain: process.env.FIREBASE_AUTH_DOMAIN,
  projectId: process.env.FIREBASE_PROJECT_ID,
  storageBucket: process.env.FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.FIREBASE_APP_ID,
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export const storeInquiryInFirebase = async (inquiry: { name: string; email: string; message: string }) => {
  try {
    await addDoc(collection(db, "inquiries"), {
      ...inquiry,
      timestamp: serverTimestamp(),
    });
    console.log("Inquiry successfully stored in Firebase");
  } catch (error) {
    console.error("Error storing inquiry in Firebase:", error);
    // We don't throw here to avoid failing the main request if Firebase is down
    // but the local DB save succeeded.
  }
};
