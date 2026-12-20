import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import CreateBlog  from "./CreateBlog";
import { LayoutDashboard, UserRound, House, BookOpen, Plus, LogOut, Menu, X } from "lucide-react";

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

      <div className="relative max-w-7xl mx-auto px-3 md:px-6 py-3 md:py-5 flex items-center justify-between">

        {/*logo in header*/}
        <Link to="/" onClick={()=> window.scrollTo(0,0)} className=" text-xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
          Blog <span className="text-blue-600">Space</span>
        </Link>

        {/*desktop navigation, hidden in mobile*/}
        <nav className="hidden lg:flex absolute left-1/2 -translate-x-1/2 items-center gap-8 text-gray-600 font-medium">

          {/*home link, when clicked on home open the home page*/}
          <Link to="/" onClick={()=> window.scrollTo(0,0)} className="text-lg font-medium text-slate-600 hover:text-blue-600 transition-colors duration-200" >Home</Link>

          {/*blogs link, when clicked on blogs open the blogs page*/}
          <a href="#blogs" className="text-lg font-medium text-slate-600 hover:text-blue-600 transition-colors duration-200" >Blogs</a>

        </nav>

        {/*login and menu (mobile) button */ }
        <div className="flex items-center gap-4">

          {/*Login button*/}
          {!user && <Link to="/login">
            <Button className="rounded-lg bg-blue-600 hover:bg-blue-800 text-white h-10 px-5 text-base font-semibold">Login</Button>
          </Link>}
          <div className="flex flex-row items-center justify-between gap-5">
          {user && user.role !== "ADMIN" && ( <span className="hidden md:block text-base">{user.email}</span>)}
          {user && user.role === "ADMIN" && 
                    <div className="hidden md:block"> 

                        <Link to="/blogs/create"> 
                            <Button className="h-10 px-5 text-base font-semibold rounded-xl bg-blue-600 hover:bg-blue-700 text-white"> Create Blog </Button>
                        </Link>

                      </div>}

          {user?.role === "ADMIN" && (
            <Link to="/admin" className="hidden md:flex items-center gap-2">
              <LayoutDashboard className="w-5 h-5"/>
              Dashboard
            </Link>

          )}
          {user && (
            <Button onClick ={handlelogout} variant="outline" className="hidden md:inline-flex text-base h-10 px-5 font-semibold rounded-lg border-red-200 bg-red-100 hover:bg-red-400 text-red-600 hover:text-white">
              LogOut
            </Button>
          )}
          </div>

      

          <div className="md:hidden">

          <Drawer>

              <DrawerTrigger className="flex items-center justify-center size-10 rounded-xl bg-blue-600 text-white shadow-sm hover:bg-blue-700 transition-colors ">
                <Menu className="size-5"/>
              </DrawerTrigger>

              <DrawerContent>

                  <DrawerHeader className="flex flex-row items-center justify-between border-b border-slate-100 p-4">
                    <div>
                      <DrawerTitle className="text-xl font-bold text-slate-900">
                        Menu
                      </DrawerTitle>
                      <DrawerDescription className="text-sm text-slate-500">
                        Explore BlogSpace
                      </DrawerDescription>
                    </div>

                    <DrawerClose className="p-2 rounded-full bg-slate-100 text-slate-600 hover:bg-red-100 hover:text-red-600 transition-colors">
                      <X className="size-5"/>
                    </DrawerClose>
                  </DrawerHeader>

                  {user &&(
                    <div className="flex items-center gap-3 m-4 p-4 rounded-2xl bg-blue-50 border border-blue-100">

                      <UserRound className="size-12 p-3 rounded-full bg-blue-100 text-blue-600 shrink-0"></UserRound>

                      <div className="min-w-0">
                        <p className="font-semibold text-slate-900">My Account</p>

                        <p className="text-sm text-gray-700 break-all">{user.email}</p>
                      </div>
                    </div>
                  )}


                  <div className="flex flex-col gap-3 p-6">

                    <DrawerClose 
                      render={<Link to="/" />} 
                      nativeButton={false} 
                      className="flex items-center gap-3 p-3 rounded-xl text-slate-900 hover:bg-blue-600 hover:text-white transition-colors"
                    >
                        <House className="size-5"/>
                        Home
                    </DrawerClose>

                    <DrawerClose 
                      render={<a href="#blogs" />} 
                      nativeButton={false}
                      className="flex items-center gap-3 p-3 rounded-xl text-slate-900 hover:bg-blue-600 hover:text-white transition-colors"
                    >
                        <BookOpen className="size-5"/>
                        Blogs
                    </DrawerClose>

                    {user?.role === "ADMIN" && (
                      <DrawerClose 
                        render={<Link to="/admin"/>} 
                        nativeButton={false} 
                        className="flex items-center gap-3 p-3 rounded-xl text-slate-900 hover:bg-blue-600 hover:text-white transition-colors"
                        >
                          <LayoutDashboard className="size-5"/>
                          Dashboard
                      </DrawerClose>

                    )}

                    {user && user.role==="ADMIN" && (
                      <Link to="/blogs/create">

                            <Button className="w-full rounded-xl bg-blue-600 text-white font-extrabold py-5 
                                              hover:bg-blue-700 hover:shadow-md transition-all duration-300"
                            > 
                              <Plus className="size-5"/>
                              Create Blog 
                            </Button>

                      </Link>
                    )}

                    {!user && (
                      <DrawerClose render={<Link to="/login" />} nativeButton={false}>
                        Login
                      </DrawerClose>
                    )}

                    {user && (
                      <DrawerClose 
                        onClick={handlelogout} 
                        className="flex items-center justify-center gap-3 w-full rounded-xl p-3 border border-red-200 bg-red-100 text-red-600 font-semibold hover:bg-red-600 hover:text-white hover:shadow-md transition-all duration cursor-pointer"
                      >
                          <LogOut className="size-5"/>
                          LogOut
                      </DrawerClose>                   
                    )}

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