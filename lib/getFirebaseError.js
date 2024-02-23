export function getFirebaseError(error) {
  switch (error.code) {
    case "auth/email-already-in-use":
      return "L'email inserita è già associata a un account esistente.";
    case "auth/wrong-password":
      return "Credenziali non valide.";
    case "auth/too-many-requests":
      return "Troppi tentativi di accesso falliti. Riprova più tardi.";
    case "auth/weak-password":
      return "La password inserita è troppo debole.\n\nAssicurati che la password contenga almeno 6 caratteri e riprova.";
    case "auth/user-not-found":
      return "L'email inserita non è associata a nessun account.";
    default:
      return "Qualcosa non ha funzionato!";
  }
}
