
import { Input } from "@/components/ui/input";

import {Button} from "@/components/ui/button";
import { Label } from "@/components/ui/label";


import RichTextEditor from "./RichTextEditor";

import {useForm, Controller} from "react-hook-form";
import { z } from "zod";
import {zodResolver } from "@hookform/resolvers/zod";

import { useNavigate, Link } from "react-router-dom";

import { toast } from "sonner";
import { FilePlus, Send , ArrowLeft} from "lucide-react";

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
    
      
      <div className="max-w-4xl mx-auto px-4 py-6 md:p-8">
          
          <Link 
            to="/"
            className="inline-flex items-center gap-2 rounded-xl bg-blue-50 px-4 py-2 mb-6 text-sm
              font-semibold text-blue-600 hover:bg-blue-100 transition-colors"
          >
            <ArrowLeft className="size-4"/>
            Back to Home
          </Link>
          
          <h1 className="flex items-center gap-4 text-2xl md:text-3xl font-bold text-slate-900">
            <FilePlus className="size-10 p-2 rounded-xl bg-blue-100 text-blue-600 shrink-0"/>
            Create Blog
          </h1>

          <p className=" text-sm md:text-base text-gray-500 mb-8 mt-2">
            Create and Publish a new article.
          </p>
      

          <form noValidate className="space-y-5 rounded-2xl border border-slate-200 bg-white p-4 md:p-8 shadow-sm" onSubmit={handleSubmit(handleCreate)}>

              <div className="flex flex-col gap-2">
                  <Label htmlFor="title">Title</Label>
                  <Input 
                    id="title"
                    placeholder="Title of article" 
                    {...register("title")}
                    className="h-11 rounded-xl border-slate-200 bg-slate-50 text-slate-800 focus-visible:ring-blue-500"  
                  />
                  {errors.title && (
                    <p className="text-red-500 text-sm">
                      {errors.title.message}
                    </p>
                  )}
              </div>

              <div className="flex flex-col gap-2">
                  <Label htmlFor="description">Description</Label>
                  <Input 
                    id="description"
                    placeholder="description" 
                    {...register("description")}
                    className="h-11 rounded-xl border-slate-200 bg-slate-50 text-slate-800 focus-visible:ring-blue-500"  
                  />
                  {errors.description && (
                    <p className="text-red-500 text-sm">
                      {errors.description.message}
                    </p>
                  )}
              </div>
              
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
              
              
              <div className="flex flex-col gap-2">
                  <Label htmlFor="imageLink">Image Link</Label>
                  <Input 
                    id="imageLink"
                    placeholder="Image Link" 
                    {...register("imageLink")}
                    className="h-11 rounded-xl border-slate-200 bg-slate-50 text-slate-800 focus-visible:ring-blue-500"  
                  />
              </div>

              <Button type="submit"
                  className="w-full sm:w-auto h-11 px-8 rounded-xl bg-blue-600 text-white font-semibold 
                    hover:bg-blue-700 hover:shadow-md transition-all duration-300
                  "
              >

                <Send className="size-4"/>
                Publish
              
              </Button>

          </form>


      </div>
    
  )
}