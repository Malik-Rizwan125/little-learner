import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc, serverTimestamp } from "firebase/firestore";

/**
 * Main Firebase Integration Logic
 * 1. Initialize Firebase with environment secrets
 * 2. Export a unified function to handle form submission and data storage
 */

const firebaseConfig = {
  apiKey: process.env.FIREBASE_API_KEY,
  authDomain: process.env.FIREBASE_AUTH_DOMAIN,
  projectId: process.env.FIREBASE_PROJECT_ID,
  storageBucket: process.env.FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.FIREBASE_APP_ID,
};

// Initialize Firebase once
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

/**
 * Handles the complete process of storing an inquiry in Firebase.
 * This encapsulates connection, collection targeting, and document creation.
 */
export const storeInquiryInFirebase = async (inquiry: { name: string; email: string; message: string }) => {
  try {
    // 1. Get reference to 'inquiries' collection
    const inquiriesCollection = collection(db, "inquiries");

    // 2. Submit response and store data with server-side timestamp
    const docRef = await addDoc(inquiriesCollection, {
      ...inquiry,
      timestamp: serverTimestamp(),
    });

    console.log(`[Firebase] Inquiry stored successfully with ID: ${docRef.id}`);
    return docRef.id;
  } catch (error) {
    console.error("[Firebase] Submission failed:", error);
    throw error;
  }
};
