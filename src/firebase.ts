import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAnJa3f-A001wahwbzkR_2CXARCMQQzMpc",
  authDomain: "indian-restuarent.firebaseapp.com",
  projectId: "indian-restuarent",
  storageBucket: "indian-restuarent.firebasestorage.app",
  messagingSenderId: "498922067151",
  appId: "1:498922067151:web:19dbf4029f79ffff1013ba"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;
