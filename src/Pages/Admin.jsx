import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { LayoutDashboard,Users , FileText , UserRound } from "lucide-react";

import CreateBlog from "../components/CreateBlog";
import BlogCard from "../components/BlogCard";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
}from "@/components/ui/table";


export default function Admin () {
  const [activeTab , setActiveTab]=useState("blogs");
  const [user,setUser]= useState(null);
  const token = localStorage.getItem("token");

  const [blogs , setBlogs]=useState([]);

  const [users , setUsers]=useState([]);

  useEffect(()=>{
    fetch("http://localhost:5000/api/auth/me",{
      headers: {
        Authorization : `Bearer ${token}`
      }
    })
      .then(res=> res.json())
      .then(result => {
        if (result.success){
          setUser(result.user);
        }
      });

  },[token])

  useEffect(()=> {
    fetch ("http://localhost:5000/api/blogs")
      .then (res => res.json())
      .then (result=> {
        if (result.success){
          setBlogs(result.data);
        }
      })
  },[])

  useEffect(()=>{
    if (activeTab !== "users") return;

    fetch("http://localhost:5000/api/users",{
      headers:{
        Authorization:`Bearer ${token}`
      }
    })
      .then(res=>res.json())
      .then (result=>{
        console.log("users:", result);

        if (result.success){
          setUsers(result.data);
        }
      });

  },[activeTab, token])

  async function handleDeleteUser(id){
    if (!confirm ("are you sure to delete this user?")) return;
    
    const response= await fetch(`http://localhost:5000/api/users/${id}`, {

      method:"DELETE",
      headers:{
        Authorization:`Bearer ${token}`
      }
    });

    if (response.ok) {
      setUsers(users.filter(user => user.id !== id))
    }else{
      alert ("failed to delete user.")
    }
  }

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-8">

      <div className="flex items-start justify-between gap-2 mb-8">


        <div className="flex flex-col gap-6">
          <h1 className="flex items-center gap-2 text-md md:text-3xl font-bold">
            <LayoutDashboard/>
            Admin Dashboard
          </h1>

          {user && (
            <div className="flex items-center gap-3 border rounded-lg p-2 md:p-4 mb-6">

              <UserRound className="w-8 h-8 shrink-0"></UserRound>

              <div className="min-w-0">
                <p className="font-semibold text-md md:text-base">Administrator</p>

                <p className="text-xs md:text-sm text-gray-500 break-all">{user.email}</p>
              </div>
            </div>
          )}

        </div>

        <Link to ="/" className="text-xs md:text-sm shrink-0 border border-gray-300 rounded-lg px-2 py-2  md:px-4 md:py-3">
          Back to Home
        </Link>
      </div>

      <div className="flex gap-3 mb-6">

        <Button variant={activeTab ==="blogs" ? "default" : "outline"} onClick={() => setActiveTab("blogs")}>
          <FileText/>
          Blogs
        </Button>

        <Button variant={activeTab ==="users" ? "default" : "outline"} onClick={() => setActiveTab("users")}>
          <Users/>
          Users
        </Button>
      </div>

      {activeTab === "blogs" && (
        <div>
          <div className="flex items-center justify-between gap-3 mb-6">
            <h2 className="text-xl font-bold">
              Manage Blogs
            </h2>
            <CreateBlog/>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {blogs.map(blog => (
              <BlogCard 
                key={blog.id}
                id={blog.id}
                title={blog.title}
                description={blog.description}
                image={blog.imageLink}
                category="Article"
                date={new Date(blog.createdAt).toLocaleDateString()}
                role="ADMIN"
              />
            ))}
          </div>
        </div>


      )}

      {activeTab === "users" && (
        <div>
          <h2 className="text-xl font-bold mb-6">
            Manage Users
          </h2>

          <div className="w-full overflow-x-auto">
            <Table>

              <TableHeader>
              
                    <TableHead>Id</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Joined</TableHead>
                    <TableHead>Actions</TableHead>
              
              </TableHeader>

              <TableBody>
                {users.map(item=>(
                  <TableRow key={item.id}>

                    <TableCell>{item.id}</TableCell>

                    <TableCell>{item.email}</TableCell>

                    <TableCell>{item.role}</TableCell>

                    <TableCell>{new Date(item.createdAt).toLocaleDateString("en-GB")}</TableCell>

                    <TableCell> 

                      {user && item.id !== user.id &&(
                        <Button variant="destructive" onClick={()=>handleDeleteUser(item.id)}> 
                          Delete 
                        </Button>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
        </div>
      
    </div>
  )}
  </div>
  );
}
