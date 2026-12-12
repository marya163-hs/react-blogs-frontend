import {
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetTrigger,
}from "@/components/ui/sheet";
import { Input } from "@/components/ui/input";

import {Button} from "@/components/ui/button";


import RichTextEditor from "./RichTextEditor";

import {useForm, Controller} from "react-hook-form";
import { z } from "zod";
import {zodResolver } from "@hookform/resolvers/zod";

const blogSchema= z.object({
  title: z.string().trim().min(1,"title is required"),
  description: z.string().trim().min(1, "description is required"),
  content: z.string().refine(
    (value) => value.replace(/<[^>]*>/g, "").trim().length >0,
    {message : "Content is required"}
  ),
  imageLink: z.string().optional()
})

export default function CreateBlog({ onCreate }) {

  const {
    register,
    handleSubmit,
    control,
    formState: {errors}
  }= useForm({
    resolver: zodResolver(blogSchema),
    defaultValues:{
      title: "",
      description: "",
      content:"",
      imageLink:""
    }
  })

  async function handleCreate (data) {
    const token = localStorage.getItem("token");
    console.log("token exists:" , !!token);

    const response= await fetch ("http://localhost:5000/api/blogs", {
      method:"POST",
      headers: {
        "Content-Type" : "application/json",
        Authorization  : `Bearer ${token}`,

      },
      body : JSON .stringify(data),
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

          <form noValidate onSubmit={handleSubmit(handleCreate)}>

              <Input placeholder="Title of article" {...register("title")}/>
              {errors.title && (
                <p className="text-red-500 text-sm">
                  {errors.title.message}
                </p>
              )}

              <Input placeholder="description" {...register("description")}/>
              {errors.description && (
                <p className="text-red-500 text-sm">
                  {errors.description.message}
                </p>
              )}
              
              <Controller 
                name="content"
                control={control}
                render= {({field})=>(
                  <RichTextEditor content={field.value} onChange={field.onChange}/>
          
                )}
              />
              {errors.content && (
                <p className="text-red-500 text-sm">
                  {errors.content.message}
                </p>
              )}

              <Input placeholder="Image Link" {...register("imageLink")}/>

              <Button type="submit">Publish</Button>

          </form>


        </SheetHeader>
      </SheetContent>
      </SheetTrigger>
    
  )
}