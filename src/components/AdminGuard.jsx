import { useState, useEffect } from "react";
import { Navigate } from "react-router-dom";

export default function AdminGaurd({children}) {

  const [user,setUser]=useState(null);
  const [loading , setLoading]=useState(true);

  const token = localStorage.getItem("token");

  useEffect(()=> {

    if (!token) {
      setLoading(false);
      return
    }

    fetch("http://localhost:5000/api/auth/me",{
      headers:{
        Authorization:`Bearer ${token}`
      }
    })
      .then (res => res.json())
      .then(result=> {
        if (result.success){
          setUser(result.user);
        }
      })
      .catch(error=>console.log(error))
      .finally(() =>setLoading(false))
  },[token]);

  if(loading) {return <p>loading...</p>;}

  if (!user){ return <Navigate to="/" replace/>;}

  if (user.role!== "ADMIN") {
    return <Navigate to="/" replace/>;
  }

  return children;
}