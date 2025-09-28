// admin.js
import { auth, db } from "../firebase.js";
import { createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.12.3/firebase-auth.js";
import {
  doc,
  setDoc,
} from "https://www.gstatic.com/firebasejs/10.12.3/firebase-firestore.js";

const form = document.getElementById("createUserForm");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("newEmail").value;
  const password = document.getElementById("newPassword").value;
  const role = document.getElementById("role").value;

  try {
    // Créer utilisateur
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );
    const user = userCredential.user;

    // Sauvegarder rôle dans Firestore
    await setDoc(doc(db, "users", user.uid), {
      email: email,
      role: role,
    });

    alert("Utilisateur créé avec succès !");
  } catch (error) {
    alert("Erreur lors de la création : " + error.message);
  }
});
