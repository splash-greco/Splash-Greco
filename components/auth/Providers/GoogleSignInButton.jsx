"use client";

import { useEffect, useRef } from "react";
import { GoogleAuthProvider, signInWithCredential } from "firebase/auth";
import { auth } from "@/lib/firebaseConfig";
import { showToast } from "@/lib/toastUtils";

export default function GoogleSignInButton() {
  const buttonRef = useRef(null);

  useEffect(() => {
    if (!window.google?.accounts?.id) return;

    window.handleGoogleSignIn = async (response) => {
      try {
        const credential = GoogleAuthProvider.credential(response.credential);
        await signInWithCredential(auth, credential);
      } catch (err) {
        console.error(err);
        showToast("Errore durante il login con Google", "error");
      }
    };

    window.google.accounts.id.initialize({
      client_id: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID,
      callback: window.handleGoogleSignIn,
      auto_select: true,
      itp_support: true,
    });

    if (buttonRef.current) {
      window.google.accounts.id.renderButton(buttonRef.current, {
        theme: "outline",
        width: "100%",
        type: "standard",
        shape: "rectangular",
        text: "continue_with",
        logo_alignment: "left",
      });
    }

    window.google.accounts.id.prompt();
  }, []);

  return (
    <div className="overflow-hidden rounded">
      <div
        id="g_id_onload"
        data-client_id={process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID}
        data-callback="handleGoogleSignIn"
        data-auto_select="true"
        data-itp_support="true"
      />
      <div ref={buttonRef} />
    </div>
  );
}
