import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { Link , useLocation } from "react-router-dom";

import Comments from "../components/Comments";

import DOMPurify from "dompurify";

interface Blog{
  id:number;
  title:string;
  description:string;
  content:string;
  imageLink: string | null;
  category: string;
  createdAt: string;
}



//when clocked on read more open this page
function BlogDetails() {

  const { id } = useParams();

  const location = useLocation();

  const [blog, setBlog] = useState <Blog | null>(null);



  useEffect(() => {

    async function init(){

      try{

        const response= await fetch(`http://localhost:5000/api/blogs/${id}`);
        const result = await response.json();

        if (result.success){
          setBlog(result.data)
        }

      }catch (error) {
        console.log(error)
      }
    }

    init();
  
  }, [id]);

  if (!blog) {
    return <p className="text-center mt-10">Loading...</p>;
  }

  const cleanContent =DOMPurify.sanitize(blog.content)

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto bg-white p-8 rounded-xl shadow-sm">

          <Link to={`${location.state?.from || "/" }#blogs`} className="text-blue-600 hover:underline">Back to Home</Link>

          <h1 className="text-3xl font-bold mt-6 mb-4">{blog.title}</h1>

          {/*if image is available show it*/} 
          {blog.imageLink && (
            <img
              src={blog.imageLink}
              alt={blog.title}
              className="w-full rounded-lg mb-6"
            />
          )}

          <p className="text-lg text-gray-600 mb-6">{blog.description}</p>

          <hr className="mb-6" />

      
          <div dangerouslySetInnerHTML={{__html:cleanContent}}  
            className="
                text-gray-700 
                leading-relaxed 
                [&_h1]:text-3xl
                [&_h2]:text-2xl
                [&_h3]:text-xl 
                [&_ol]:list-decimal 
                [&_ol]:list-inside 
                [&_ol]:pl-6
                [&_ul]:list-disc
                [&_ul]:list-inside 
                [&_ul]:pl-6
                [&_li]:list-item
                [&_li>p]:inline
                [&_li]:my-1
                [&_p]:mb-4 
                [&_table]:w-full 
                [&_table]:border-collapse 
                [&_td]:border 
                [&_td]:border-gray-400 
                [&_td]:p-2 [&_th]:border 
                [&_th]:border-gray-400 
                [&_th]:p-2 
                [&_th]:bg-gray-100
                [&_a]:text-blue-600
                [&_a]:underline"/>
  

      </div>

      {id && <Comments blogId={id} />}
    
    </div>
  );
}

export default BlogDetails