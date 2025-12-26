
import React, { useEffect, useState } from 'react';
import { AuthContex } from './AuthContex';
import {createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut } from "firebase/auth";
import { auth } from '../Firebase/firebase.init';



const provider = new GoogleAuthProvider();

const AuthProvider = ({ children }) => {
    const [user,setuser]=useState();
    const [loding,setloding]=useState(true);
    
    
// createuser----ok--
const createuser=(email,password)=>{
    setloding(true)
    return createUserWithEmailAndPassword(auth,email,password)
}


// sing in----ok---
const singinuser=(email,password)=>{
    setloding(true)
    return signInWithEmailAndPassword(auth,email,password)
}


// sing out--ok----
const singout=()=>{
    setloding(true)
    return signOut(auth)
}

// sing in with google----ok---
const singinwithgoogle=()=>{
    setloding(true)
    
    return signInWithPopup(auth,provider)
}



// useeffect--
useEffect(()=>{
    const unsubscribe = onAuthStateChanged(auth,(currentuser)=>{
        console.log(currentuser)
        setuser(currentuser)
        setloding(false)
    })

    return ()=>{
        unsubscribe()
    }
},[])

    // pass data in auth info--
    const authinfo = {
        singinwithgoogle,
        singout,
        singinuser,
      createuser,
      setloding,
      setuser,
      user,
      loding,
    };
  return (
    <div>
      <AuthContex value={authinfo}>{children}</AuthContex>
    </div>
  );
};

export default AuthProvider;