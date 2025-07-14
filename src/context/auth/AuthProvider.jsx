import React, { useEffect, useState } from "react";
import { AuthContext } from "./AuthContext";
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { auth } from "../../firebaseConfig/firebaseConfig";
import UseAxiosSecure from "../../hooks/UseAxiosSecure";

const AuthProvider = ({ children }) => {
  const [loader, setLoader] = useState(true);
  const [user, setUser] = useState(null);
  const axiosSecure = UseAxiosSecure()

  const userRegister = (email, password) => {
    setLoader(true);
    return createUserWithEmailAndPassword(auth, email, password);
  };

  const userLogin = (email, password) => {
    setLoader(true);
    return signInWithEmailAndPassword(auth, email, password);
  };

  const userLogOut = async () => {
    setLoader(true);
    try {
          await signOut(auth);
          setUser(null);
      } finally {
          setLoader(false);
      }
  };

  useEffect(() => {
  const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
    setUser(currentUser);
    setLoader(false);

    if (currentUser?.email) {
      axiosSecure
        .post('/jwt', { email: currentUser.email },{ withCredentials: true})
        .then((res) => res.data)
        .catch((err) => {
          console.error("JWT Error:", err);
        });
    }
  });

  return () => unsubscribe();
}, []);

  const userInfo = {
    userRegister,
    userLogin,
    user,
    loader,
    userLogOut,
  };

  return (
    <AuthContext value={userInfo}>
      {children}
    </AuthContext>
  );
};

export default AuthProvider;
