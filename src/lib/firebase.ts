import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDRHFJ1syihvjPf43IeOxzTe2yY1FLAsew",
  authDomain: "friosphere.firebaseapp.com",
  projectId: "friosphere",
  storageBucket: "friosphere.firebasestorage.app",
  messagingSenderId: "449744401664",
  appId: "1:449744401664:web:f1d84311e839228e0e2fe5",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
