import { useEffect, useState } from "react";
import { Link , useSearchParams} from "react-router-dom";
import { Button } from "@/components/ui/button";
import { LayoutDashboard,Users , FileText , UserRound } from "lucide-react";
import BlogCard from "../components/BlogCard";
import { toast } from "sonner";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
}from "@/components/ui/table";


import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
  PaginationLink,
} from "@/components/ui/pagination";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

import useAuthStore from "../store/authStore";

interface Blog {
  id:number;
  title: string;
  description: string;
  imageLink: string | null;
  createdAt: string;
}

interface User {
  id:number;
  email: string;
  role: "ADMIN" | "USER";
  createdAt: string;

}



export default function Admin () {

  const [searchParams , setSearchParams]= useSearchParams();

  const [activeTab , setActiveTab]=useState("blogs");
  const user= useAuthStore((state)=>state.user);
  const token = localStorage.getItem("token");

  const [blogs , setBlogs]=useState<Blog[]>([]);

  const [users , setUsers]=useState<User[]>([]);

  const page = Number(searchParams.get("page")) || 1;
  const take = 4;
  const skip = (page - 1) * take;

  async function fetchblogs(){

    try {

      const response= await fetch (`http://localhost:5000/api/blogs?take=${take}&skip=${skip}`)
      const result= await response.json();

      if (result.success){
        setBlogs(result.data);
      }
    }catch (error){
      console.log(error);
    }
  }

  useEffect(()=> {
    fetchblogs();     
  },[page])

  useEffect(()=>{
    if (activeTab !== "users") return;

    async function init(){

      try{

        const response = await fetch("http://localhost:5000/api/users",{
          headers:{
            Authorization:`Bearer ${token}`
          }
        })

        const result = await response.json();

        if  (result.success){
          setUsers(result.data);
        }
      }catch(error){
        console.log(error)
      }
    }

    init();
      

  },[activeTab, token])

  async function handleDeleteUser(id: number){

    const response= await fetch(`http://localhost:5000/api/users/${id}`, {

      method:"DELETE",
      headers:{
        Authorization:`Bearer ${token}`
      }
    });

    if (response.ok) {
      setUsers(users.filter(user => user.id !== id))
    }else{
      toast.error ("failed to delete user.")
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
            <Link to ="/blogs/create">
              <Button>Create Blog</Button>
            </Link>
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
                onDelete={fetchblogs}
              />
            ))}
          </div>

          <div className="col-span-full flex justify-center mt-8">
              <Pagination>
                <PaginationContent>
                  
                  <PaginationItem>
                    <PaginationPrevious
                      onClick={() => {
                        if (page > 1){
                          setSearchParams(prev => {
                            prev.set("page", String(page -1));
                            return prev;
                          })
                        }
                      }}
                      //if we are in page1 =>
                      aria-disabled={page ===1}
                      className={page===1 ?" pointer-events-none opacity-50" : ""}
                    />
                  </PaginationItem>

                  {/*show the number of page*/}
                  <PaginationItem>
                    <PaginationLink isActive>
                      {page}
                    </PaginationLink>
                  </PaginationItem>

                  <PaginationItem>
                    <PaginationNext
                      onClick={() => {
                        if (blogs.length === take) {
                          setSearchParams(prev=> {
                            prev.set("page", String(page+1));
                            return prev;
                          })
                        }
                      }}
                      //disable next on last page
                      aria-disabled = {blogs.length < take}
                      className={blogs.length < take ?"pointer-events-none opacity-50" : ""}
                    />
                  </PaginationItem>

                </PaginationContent>
              </Pagination>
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
                        <AlertDialogTrigger>

                            <Button 
                              variant="destructive"
                              className="h-7 sm:h-9 px-2 sm:px-3 text-xs sm:text-sm"
                            >
                              Delete
                            </Button>
                
                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle>
                                  Delete this User ?
                                </AlertDialogTitle>
                
                                <AlertDialogDescription>
                                  This user and all their comments will be deleted. 
                                  This action cannot be undone.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                
                              <AlertDialogFooter>
                                <AlertDialogCancel>
                                  Cancle
                                </AlertDialogCancel>
                
                                <AlertDialogAction onPress={()=> handleDeleteUser(item.id)} variant="destructive">
                                  Delete
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          
                        
                        </AlertDialogTrigger>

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
