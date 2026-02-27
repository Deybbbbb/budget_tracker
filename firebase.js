// firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDVXckYno8cRHR3uXJiHJd3w_oDv08PT8I",
  authDomain: "budget-tracker-e29e2.firebaseapp.com",
  projectId: "budget-tracker-e29e2",
  storageBucket: "budget-tracker-e29e2.firebasestorage.app",
  messagingSenderId: "88748574917",
  appId: "1:88748574917:web:177abc906990b3cc3e08ac"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
