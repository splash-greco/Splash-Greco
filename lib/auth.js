import {
  createUserWithEmailAndPassword,
  deleteUser,
  GoogleAuthProvider,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
} from "firebase/auth";
import { auth } from "./firebaseConfig";

export async function login(email, password) {
  try {
    const userCredential = await signInWithEmailAndPassword(
      auth,
      email,
      password,
    );
    return userCredential.user;
  } catch (error) {
    throw new Error(handleFirebaseError(error));
  }
}

export function signInWithGoogle() {
  const provider = new GoogleAuthProvider();
  return signInWithPopup(auth, provider);
}

export async function logout() {
  try {
    await signOut(auth);
  } catch (error) {
    throw new Error(handleFirebaseError(error));
  }
}

export async function deleteAccount() {
  try {
    await deleteUser(auth.currentUser);
  } catch (error) {
    throw new Error(handleFirebaseError(error));
  }
}

export async function register(email, password) {
  try {
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      email,
      password,
    );
    await triggerVerificationEmail();
    return userCredential.user;
  } catch (error) {
    throw new Error(handleFirebaseError(error));
  }
}

export async function triggerVerificationEmail() {
  try {
    await sendEmailVerification(auth.currentUser);
  } catch (error) {
    throw new Error(handleFirebaseError(error));
  }
}

export async function resetPassword(email) {
  try {
    await sendPasswordResetEmail(auth, email);
  } catch (error) {
    throw new Error(handleFirebaseError(error));
  }
}

function handleFirebaseError(error) {
  switch (error.code) {
    case "auth/invalid-email":
      return "L'email inserita non è valida.";
    case "auth/user-not-found":
      return "L'account con questa email non esiste.";
    case "auth/wrong-password":
      return "Email o password errati. Riprova.";
    case "auth/too-many-requests":
      return "Hai effettuato troppe richieste, prova più tardi.";
    case "auth/email-already-in-use":
      return "Questa email è già associata a un altro account.";
    default:
      return "Si è verificato un errore, per favore riprova.";
  }
}
