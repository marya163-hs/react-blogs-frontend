import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";

import Comments from "../components/Comments";

import DOMPurify from "dompurify";



//when clocked on read more open this page
function BlogDetails() {

  const { id } = useParams();

  const [blog, setBlog] = useState(null);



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

          <Link to="/" className="text-blue-600 hover:underline">Back to Home</Link>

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

      
          <div dangerouslySetInnerHTML={{__html:cleanContent}}  className="text-gray-700 leading-relaxed [&_h1]:text-3xl [&_ol]:list-decimal [&_ol]:pl-4 [&_ul]:list-disc [&_ul]:pl-4 [&_p]:mb-4"/>
  

      </div>

      <Comments blogId={id} />
    
    </div>
  );
}

export default BlogDetails