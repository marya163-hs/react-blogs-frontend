import {
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetTrigger,
}from "@/components/ui/sheet";

import { useState } from "react";
import { Input } from "@/components/ui/input";

import {Button} from "@/components/ui/button";


import RichTextEditor from "./RichTextEditor";

export default function CreateBlog({ onCreate }) {

  const [title , setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [imageLink , setImageLink] = useState ("");
  const [content , setContent] = useState("");

  async function handleSubmit () {
    const token = localStorage.getItem("token");
    console.log("token exists:" , !!token);

    const response= await fetch ("http://localhost:5000/api/blogs", {
      method:"POST",
      headers: {
        "Content-Type" : "application/json",
        Authorization  : `Bearer ${token}`,

      },
      body : JSON .stringify({
        title,
        description,
        content,
        imageLink,
      }),
    });

    const result= await response.json();
    

    if (response.ok && result.success) {
      alert ("Blog created successfully");
      await onCreate();
    }else{
      alert(result.error || "failed to create blog");
    }
  }
  

  return(
    
      
      <SheetTrigger>
        <Button>Create Blog</Button>
      

      <SheetContent side="right" className="overflow-y-auto">
        <SheetHeader>
          
          <SheetTitle >Create Blog</SheetTitle>

          <SheetDescription className="mb-6 mt-2">
            Create and Publish a new article.
          </SheetDescription>

          <Input placeholder="Title of article" value={title} onChange={(e) => setTitle(e.target.value)}/>

          <Input placeholder="description" value={description} onChange={(e) => setDescription(e.target.value)}/>
          
          <RichTextEditor content={content} onChange={setContent}/>

          <Input placeholder="Image Link" value={imageLink} onChange={(e) => setImageLink(e.target.value)}/>

          <Button type="button" onClick={handleSubmit}>Publish</Button>


        </SheetHeader>
      </SheetContent>
      </SheetTrigger>
    
  )
}