import Home from './Pages/Home'
import {BrowserRouter, Routes , Route} from "react-router-dom"
import BlogDetails from './Pages/BlogDetails'
import Login from './Pages/Login'
import Signup from './Pages/SignUp'
import Admin from './Pages/Admin'
import AdminGaurd from './components/AdminGuard'
import { useEffect } from 'react';
import useAuthStore from './store/authStore'

function App() {

  const fetchUser = useAuthStore((state)=> state.fetchUser);
  useEffect(()=>{
    fetchUser();
  },[fetchUser])
  return (
    <BrowserRouter>

      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/blogs/:id' element={<BlogDetails/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path="/signup" element={<Signup />} />
        <Route path="/admin" 
          element={
            <AdminGaurd>
              <Admin/>
            </AdminGaurd>}
        />


      </Routes>
    
    
    </BrowserRouter>
  )

}

export default App