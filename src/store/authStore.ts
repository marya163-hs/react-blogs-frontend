import {create} from "zustand";

interface User {
  id: number;
  email: string;
  role: "ADMIN" | "USER";
  createedAt: string ;
}

interface AuthState{
  user: User | null ;
  loading : boolean;
  initialized: boolean ;
  setUser: (user:User | null ) => void;
  fetchUser: ()=> Promise<void>;
}

const useAuthStore = create<AuthState>()((set, get)=>({
  user:null,
  loading:true,
  initialized: false,

  setUser:(user) => set({user}),

  fetchUser: async()=>{

    if(get().initialized) return;

    set({initialized:true});

    const token= localStorage.getItem("token");

    if (!token) {
      set({loading:false});
      return;
    };

    try{
      const response= await fetch("http://localhost:5000/api/auth/me",{
        headers:{
          Authorization:`Bearer ${token}`
        }
      });

      const result= await response.json();

      if (result.success){
        set({user:result.user})
      }
    }catch(error){
      console.log(error);
    }finally{
      set({loading:false});
    }
  }
}));

export default useAuthStore;