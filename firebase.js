// Import Firebase SDK (via CDN ou npm si projet bundlé)
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.3/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.3/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.3/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyANT8etmAOiQBpw-OptnbGfChAqn3BVaoE",
  authDomain: "testapptontine.firebaseapp.com",
  databaseURL: "https://testapptontine-default-rtdb.firebaseio.com",
  projectId: "testapptontine",
  storageBucket: "testapptontine.firebasestorage.app",
  messagingSenderId: "194829682729",
  appId: "1:194829682729:web:7329636f6534a6d88df438",
};

// Init Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
