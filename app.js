import { auth, db } from "./firebase.js";
import { signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.12.3/firebase-auth.js";
import {
  doc,
  getDoc,
} from "https://www.gstatic.com/firebasejs/10.12.3/firebase-firestore.js";

const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  try {
    // Connexion utilisateur
    const userCredential = await signInWithEmailAndPassword(
      auth,
      email,
      password
    );
    const user = userCredential.user;

    // Récupérer rôle depuis Firestore
    const userDoc = await getDoc(doc(db, "users", user.uid));

    if (userDoc.exists()) {
      const role = userDoc.data().role;

      if (role === "admin") {
        window.location.href = "./admin/admin.html"; // redirection admin
      } else {
        window.location.href = "./users/user.html"; // redirection user
      }
    } else {
      alert("Aucun rôle trouvé pour cet utilisateur !");
    }
  } catch (error) {
    alert("Erreur de connexion : " + error.message);
  }
});
