import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import CreateBlog  from "./CreateBlog";
import { UserRound } from "lucide-react";

import { LayoutDashboard } from "lucide-react";

import useAuthStore from "../store/authStore";

import {
  Drawer,
  DrawerTrigger,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
  DrawerClose,
} from "@/components/ui/drawer";

{/* header component*/}
function Header () {

  const {user , setUser} = useAuthStore();
  const token = localStorage.getItem("token");
  

  function handlelogout() {
    localStorage.removeItem("token");
    setUser(null);
  }



  {/*what we want in header*/}
  return (
    <header className=" bg-white/90 border-b border-slate-200 backdrop-blur-md shadow-sm sticky top-0 z-50">

      <div className=" max-w-7xl mx-auto px-3 md:px-6 py-3 md:py-5 flex items-center justify-between">

        {/*logo in header*/}
        <Link to="/" onClick={()=> window.scrollTo(0,0)} className=" text-xl md:text-2xl font-extrabold text-slate-900 tracking-tight">
          Blog <span className="text-blue-600">Space</span>
        </Link>

        {/*desktop navigation, hidden in mobile*/}
        <nav className="hidden md:flex items-center gap-8 text-gray-600 font-medium">

          {/*home link, when clicked on home open the home page*/}
          <Link to="/" onClick={()=> window.scrollTo(0,0)} className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors duration-200" >Home</Link>

          {/*blogs link, when clicked on blogs open the blogs page*/}
          <a href="#blogs" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors duration-200" >Blogs</a>

        </nav>

        {/*login and menu (mobile) button */ }
        <div className="flex items-center gap-4">

          {/*Login button*/}
          {!user && <Link to="/login">
            <Button className="rounded-lg bg-blue-600 hover:bg-blue-800 text-white px-6 font-bold">Login</Button>
          </Link>}
          <div className="flex flex-row items-center justify-between gap-5">
          {user && user.role !== "ADMIN" && ( <span className="hidden md:block text-sm">{user.email}</span>)}
          {user && user.role === "ADMIN" && 
                    <div className="hidden md:block"> 

                        <Link to="/blogs/create"> 
                            <Button className="rounded-xl bg-blue-600 hover:bg-blue-700 text-white"> Create Blog </Button>
                        </Link>

                      </div>}

          {user?.role === "ADMIN" && (
            <Link to="/admin" className="hidden md:flex items-center gap-2">
              <LayoutDashboard className="w-5 h-5"/>
              Dashboard
            </Link>

          )}
          {user && (
            <Button onClick ={handlelogout} variant="outline" className="rounded-lg border-slate-200 hover:bg-red-50 hover:text-red-600">
              LogOut
            </Button>
          )}
          </div>

      

          <div className="md:hidden">

          <Drawer>

              <DrawerTrigger className="border rounded-md px-4 py-2">
                ☰
              </DrawerTrigger>

              <DrawerContent>

                  {user &&(
                    <div className="flex items-center gap-3 p-4 border-b">

                      <UserRound className="w-10 h-10 text-blue-600 shrink-0"></UserRound>

                      <div className="min-w-0">
                        <p className="font-bold">My Account</p>

                        <p className="text-sm text-gray-600 break-all">{user.email}</p>
                      </div>
                    </div>
                  )}

                  {user?.role === "ADMIN" && (
                    <DrawerClose render={<Link to="/admin"/>} nativeButton={false} className="flex items-center gap-2 p-3">
                      <LayoutDashboard/>
                      Dashboard
                    </DrawerClose>

                  )}

                  {user && user.role==="ADMIN" && (
                      <Link to="/blogs/create"> 
                            <Button> Create Blog </Button>
                      </Link>)}

                  <div className="flex flex-col gap-5 p-6">

                    <DrawerClose render={<Link to="/" />} nativeButton={false}>
                      Home
                    </DrawerClose>

                    <DrawerClose render={<a href="#blogs" />} nativeButton={false}>
                      Blogs
                    </DrawerClose>

                    {!user && (
                      <DrawerClose render={<Link to="/login" />} nativeButton={false}>
                        Login
                      </DrawerClose>
                    )}

                    <DrawerClose className="border rounded-md p-2">
                      Close
                    </DrawerClose>

                  </div>

              </DrawerContent>

          </Drawer>
          </div>

        </div>
 
      </div>

      
    </header>
  )
}

export default Header 