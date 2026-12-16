import Home from './Pages/Home'
import {BrowserRouter, Routes , Route} from "react-router-dom"
import BlogDetails from './Pages/BlogDetails'
import Login from './Pages/Login'
import Signup from './Pages/SignUp'
import Admin from './Pages/Admin'
import AdminGaurd from './components/AdminGuard'
import { useEffect } from 'react';
import useAuthStore from './store/authStore'

import { Toaster } from "sonner"
import CreateBlog from './components/CreateBlog'
import EditBlog from './components/EditBlog'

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
        <Route  path='/blogs/create' 
                element={
                  <AdminGaurd>
                    <CreateBlog/>
                  </AdminGaurd>
                }/>
        <Route  path='/blogs/:id/edit' 
                element={
                  <AdminGaurd>
                    <EditBlog/>
                  </AdminGaurd>
                }/>


      </Routes>

      <Toaster position="top-right" richColors/>
    
    
    </BrowserRouter>
  )

}

export default App