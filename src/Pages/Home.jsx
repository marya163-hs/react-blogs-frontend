import { useState, useEffect } from "react"

{/*import header of site*/}
import Header from "../components/Header"

//import blog card
import BlogCard from "../components/BlogCard"

//import from shadcn
import { Button } from "@/components/ui/button"

import { Field } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
  PaginationLink,
} from "@/components/ui/pagination";




{/*home component*/}
function Home () {  

  const [blogs,setBlogs]=useState([])

  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch]=useState("");


  const [user , setUser ]=useState(null);
  const token= localStorage.getItem("token")

  const [loading, setLoading]= useState(true)

  const [error , setError]= useState('')

  const [page, setPage] = useState(1);
  const take = 4;
  const skip = (page - 1) * take;

  useEffect(()=>{
    const timer = setTimeout(()=>{
      setDebouncedSearch(search);
      setPage(1);
    }, 500);

    return ()=> clearTimeout(timer);
  },[search]);

  
  useEffect(() => {

    if (!token) return;
    async function init(){

      try{

        const response=await fetch ("http://localhost:5000/api/auth/me", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const result = await response.json();

        if (result.success) {
          setUser(result.user);
        }
      }catch(error){

        console.log(error)
      }
    }

    
    init()
    
      
  }, [token]);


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

      setError(err.massage);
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
      <Header onCreate={fetchblogs}/>

      {/*main content of page*/}
      <main>

        {/*introducion of site*/}
        <section className=" bg-slate-50 px-6 py-24 ">

          <div className="max-w-7xl mx-auto text-center">

            {/*title of page*/}
            <h1 className="text-4xl md:text-6xl font-bold text-slate-900 leading-tight">
              Read stories ,
              <span className="text-blue-600"> Ideas </span>
               & inspiration
            </h1>

            {/*short explanation about site*/}
            <p className="max-w-2xl mx-auto text-gray-500 text-lg leading-8">
            Read great articles, learn new things, and find ideas for your daily life.
            </p>

            {/*bottun for going to blogs section*/}
            <a href="#blogs" className="inline-block mt-9 bg-slate-900 text-white px-8 py-3 rounded-lg hover:bg-blue-600 transition">
              Explore Blogs
            </a>
          </div>
        </section>

      

        {/*blogs section*/}
        <section id="blogs" className="max-w-7xl mx-auto px-6 py-16">

          {/*title and explain about blog*/}
          <div className="mb-10">

            <h2 className="text-3xl font-bold text-slate-900 mb-3">
              Latest Articles
            </h2>

            <Field orientation="horizontal">
              <Input type="search" placeholder="Search..." value={search}
                     onChange={(e) =>{ 
                        setSearch(e.target.value);
                      
                     }} />
            </Field>

            <p className="text-gray-500">
              Explore our latest stories and articles.
            </p>

          </div>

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
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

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
                          setPage (page-1)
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
                          setPage(page+1)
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