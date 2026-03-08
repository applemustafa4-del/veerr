import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';

// ⚠️ PLACEHOLDER CREDENTIALS
// Once you create a Firebase project, replace these with your actual keys from the Firebase Console (Project Settings > General > Web App).
const firebaseConfig = {
  apiKey: "AIzaSy_PLACEHOLDER_KEY",
  authDomain: "nexus-crypto-terminal.firebaseapp.com",
  projectId: "nexus-crypto-terminal",
  storageBucket: "nexus-crypto-terminal.appspot.com",
  messagingSenderId: "1234567890",
  appId: "1:1234567890:web:abcdef123456"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
