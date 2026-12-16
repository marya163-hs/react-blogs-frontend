
import { Input } from "@/components/ui/input";

import {Button} from "@/components/ui/button";


import RichTextEditor from "./RichTextEditor";

import {useForm, Controller} from "react-hook-form";
import { z } from "zod";
import {zodResolver } from "@hookform/resolvers/zod";

import { useNavigate } from "react-router-dom";

import { toast } from "sonner";

const blogSchema= z.object({
  title: z.string().trim().min(1,"title is required"),
  description: z.string().trim().min(1, "description is required"),
  content: z.string().refine(
    (value) => value.replace(/<[^>]*>/g, "").trim().length >0,
    {message : "Content is required"}
  ),
  imageLink: z.string().optional()
})

type BlogData= z.infer<typeof blogSchema>;

export default function CreateBlog() {

  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    control,
    formState: {errors}
  }= useForm<BlogData>({
    resolver: zodResolver(blogSchema),
    defaultValues:{
      title: "",
      description: "",
      content:"",
      imageLink:""
    }
  })

  async function handleCreate (data: BlogData ) {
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
      toast.success ("Blog created successfully");
      navigate("/")
    }else{
      toast.error (result.error || "failed to create blog");
    }
  }
  

  return(
    
      
      <div className="max-w-4xl mx-auto p-6">

          <h1 className="text-3xl font-bold">
            Create Blog
          </h1>

          <p className="text-gray-500 mb-6 mt-2">
            Create and Publish a new article.
          </p>
      

          <form noValidate className="space-y-4" onSubmit={handleSubmit(handleCreate)}>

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


      </div>
    
  )
}