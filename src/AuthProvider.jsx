import React, { useEffect, useState } from 'react';
import { AuthContext } from './AuthContext';
import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signOut, updateProfile } from 'firebase/auth';
import { auth } from './Firebase.init';

const AuthProvider = ({children}) => {
    const[user,setUser]=useState(null)
    
    const[loading,setLoading]=useState(true)
    const createUser=(email,password)=>{
        setLoading(true)
        return createUserWithEmailAndPassword(auth,email,password)
    }
    const signInUser=(email,password)=>{
        setLoading(true)
        return signInWithEmailAndPassword(auth,email,password)
    }
    const LogOut=()=>{
        setLoading(true)
        return signOut(auth);
    }
    
  

    useEffect(()=>{
        const unsubscribe=onAuthStateChanged(auth,(currentUser)=>{
            console.log('current user has ',currentUser)
            setUser(currentUser)
            setLoading(false)
        })
        return()=>{unsubscribe()}
    },[])
      const updateUserProfile=(profile)=>{
        setLoading(true)
        // console.log(auth.currentUser)
            return updateProfile(auth.currentUser,profile)
    } 

    const userInfo={
        user,
        setUser,
        loading,
        createUser,
        signInUser,
        LogOut,
        updateUserProfile
    }
    return (
     <AuthContext.Provider value={userInfo}>
        {children}
     </AuthContext.Provider>
    );
};

export default AuthProvider;