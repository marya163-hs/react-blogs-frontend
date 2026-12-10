
import { Navigate } from "react-router-dom";

import useAuthStore from "../store/authStore";


export default function AdminGaurd({children}) {

  const user=useAuthStore((state)=>state.user);
  const loading= useAuthStore((state)=>state.loading)

  const token = localStorage.getItem("token");


  if(loading) {return <p>loading...</p>;}

  if (!user){ return <Navigate to="/" replace/>;}

  if (user.role!== "ADMIN") {
    return <Navigate to="/" replace/>;
  }

  return children;
}