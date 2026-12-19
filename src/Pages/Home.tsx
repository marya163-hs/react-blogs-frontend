import { useState, useEffect } from "react"

{/*import header of site*/}
import Header from "../components/Header"

//import blog card
import BlogCard from "../components/BlogCard"

//import from shadcn
import { Button } from "@/components/ui/button"

import { Field } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

import { ArrowRight , Search} from "lucide-react";

import type React from "react";

import { useSearchParams } from "react-router-dom"

import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
  PaginationLink,
} from "@/components/ui/pagination";

import useAuthStore from "../store/authStore"

interface Blog{
  id:number;
  title: string;
  description: string;
  content: string;
  imageLink: string| null;
  category:string;
  createdAt: string;
}



{/*home component*/}
function Home () {  

  const [searchParams , setSearchParams] = useSearchParams();

  const [blogs,setBlogs]=useState<Blog[]>([])

  const [search, setSearch] = useState(
    searchParams.get("search") || ""
  );
  const debouncedSearch = searchParams.get("search")|| "";

  useEffect(()=>{
    setSearch(debouncedSearch);
  },[debouncedSearch]);
  
  const user =useAuthStore((state)=>state.user);
  const token= localStorage.getItem("token")

  const [loading, setLoading]= useState(true)

  const [error , setError]= useState('')

  const page= Number (searchParams.get("page")) || 1;
  const take = 4;
  const skip = (page - 1) * take;

  useEffect(()=>{
    if (search === debouncedSearch) return;

    const timer = setTimeout(() => {
      setSearchParams (prev => {
        prev.set("search" , search);
        prev.set("page","1");
        return prev;
      });
    }, 500);
    return ()=> clearTimeout(timer);
  },[search, debouncedSearch , setSearchParams]);


  async function fetchblogs(){

    try {

      //send request to backend api 
      const response = await fetch(`http://localhost:5000/api/blogs?take=${take}&skip=${skip}&search=${encodeURIComponent(debouncedSearch)}`)

      //change request to json file
      const result = await response.json()

      //is the request successfull?
      if (result.success) {
        setBlogs(result.data);
      }


    }catch(err){
      if (err instanceof Error){
        setError(err.message);
      }
    }finally{
      setLoading(false);
    }
  }

  //this code run when the page is displayed for first time
  useEffect(()=> {    
    fetchblogs();
  },[debouncedSearch, page])

  return (
    <>

      {/*show header of site*/}
      <Header/>

      {/*main content of page*/}
      <main>

        {/*introducion of site*/}
        <section className=" bg-linear-to-br from-blue-100 via-slate-50 to-white px-6 py-16 md:py-28 ">

          <div className="max-w-7xl mx-auto text-center">

            {/*title of page*/}
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-slate-900 leading-tight traching-tight">
              Read stories ,
              <span className="bg-linear-to-r from-blue-600 to-indigo-500 bg-clip-text text-transparent"> Ideas </span>
               & inspiration
            </h1>

            {/*short explanation about site*/}
            <p className="max-w-xl mx-auto mt-6 text-slate-500 text-base md:text-lg leading-relaxed">
            Read great articles, learn new things, and find ideas for your daily life.
            </p>

            {/*bottun for going to blogs section*/}
            <a href="#blogs" className="inline-flex items-center mt-8 gap-2 bg-blue-600 text-white px-7 py-3 rounded-full font-medium shadow-md hover:bg-blue-700 hover:shadow-lg transition-all duration-300">
              Explore Blogs
              <ArrowRight className="size-4"/>
            </a>
          </div>
        </section>

      

        {/*blogs section*/}
        <section id="blogs" className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-16 scroll-mt-24">

          {/*title and explain about blog*/}
          <div className="mb-10 flex flex-col md:flex-row md:items-center mf:justify-between gap-5">

            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 mb-2">
              Latest Articles
            </h2>

            <p className="text-sm md:text-base text-gray-500">
              Explore our latest stories and articles.
            </p>

          </div>

          <Field orientation="horizontal" className="relative w-full md:w-80">
              <Search className=" absolute left-3 top-1/2 -translate-1/2 size-4 text-slate-400 pointer-events-none"/>
              <Input type="search" placeholder="Search..." value={search} className="h-11 pl-10 rounded-2xl bg-slate-50 border-slate-200 focus-visible:ring-blue-500"
                     onChange={(e: React.ChangeEvent<HTMLInputElement>) =>{ 
                        setSearch(e.target.value);
                      
                     }} />
            </Field>

          {/*if info is not get yet*/}
          {loading && (
            <p className="text-center text-gray-500 py-12">
              loading articles... 
            </p>
          )}

          {/*if request is error*/}
          {!loading && error && (
            <p className="text-center text-red-500 py-12">
              {error}
            </p>
          )}

          {/* if there is no articles*/}
          {!loading && !error && blogs.length === 0 && (
            <p className="text-center text-gray-500 py-12">
              no articles available yet.
            </p>
          )}

          {/*article card display grid*/}
          {!loading && !error && blogs.length > 0 && (
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-7 lg:gap-9 mt-8 md:mt-12">

             {/*with using map we create for each blog one card*/}
             {blogs
              .map((blog)=>(
                <BlogCard 
                  key={blog.id}
                  id={blog.id}
                  role={user?.role}
                  title={blog.title}
                  description={blog.description}
                  image={blog.imageLink}
                  category="Article"
                  date={new Date(blog.createdAt).toLocaleDateString()}
                  onDelete={fetchblogs}
                />
             ))}

            <div className="col-span-full flex justify-center mt-8">
              <Pagination>
                <PaginationContent>
                  
                  <PaginationItem>
                    <PaginationPrevious
                      onClick={() => {
                        if (page > 1){
                          setSearchParams (prev => {
                            prev.set("page" , String(page - 1));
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
                          setSearchParams (prev => {
                            prev.set("page" , String(page + 1));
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
      
        </section> 
        
      </main>
    </>
  )
}

export default Home