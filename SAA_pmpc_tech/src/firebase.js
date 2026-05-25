import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDO-WOWnmthFtqeIZziuufIJOf9SJPqVpw",
  authDomain: "saa-pmpc-2026.firebaseapp.com",
  projectId: "saa-pmpc-2026",
  storageBucket: "saa-pmpc-2026.firebasestorage.app",
  messagingSenderId: "110433002725",
  appId: "1:110433002725:web:19f9c00fb05894a5e3e00c",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);