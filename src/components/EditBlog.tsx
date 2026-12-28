import { useState, useEffect } from "react";
import { useParams,useNavigate , Link} from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

import RichTextEditor from "./RichTextEditor";

import {useForm, Controller} from "react-hook-form";
import { z } from "zod";
import {zodResolver } from "@hookform/resolvers/zod";

import {toast} from "sonner";

import { FilePenLine , Save, ArrowLeft} from "lucide-react";

const blogSchema= z.object({
  title: z.string().trim().min(1,"title is required"),
  description: z.string().trim().min(1, "description is required"),
  content: z.string().refine(
    (value) => value.replace(/<[^>]*>/g, "").trim().length >0,
    {message : "Content is required"}
  ),
  imageLink: z.string().optional()
})

type BlogData = z.infer<typeof blogSchema>;



export default function EditBlog() {

  const { id } = useParams();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: {errors}
  } = useForm<BlogData>({
    resolver: zodResolver(blogSchema),
    defaultValues: {
      title: "",
      description: "",
      content: "",
      imageLink: ""
    }
  })
  const [open, setOpen]= useState(false);
  const token = localStorage.getItem("token");

  useEffect(() => {

    async function init(){

      try{
        const response = await fetch (`http://localhost:5000/api/blogs/${id}`)

        const result = await response.json();

        if (result.success){
          reset({
            title: result.data.title,
            description: result.data.description,
            content: result.data.content,
            imageLink: result.data.imageLink || ""
          });
        }
      }catch (error){
        console.log(error);
        
      }
    }

    init();
     
  
  }, [id, reset]);

  async function handleEdit(data: BlogData) {

    const response = await fetch(
      `http://localhost:5000/api/blogs/${id}`,
      {
        method: "PUT",
  
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
  
        body: JSON.stringify({
          ...data,
          imageLink : data.imageLink || null
        }),
      }
    );
  
    if (response.ok) {
      toast.success("Blog updated successfully");
      navigate ("/");
    } else {
      toast.error("Update failed");
    }
  }

  return (
      <div className="max-w-4xl mx-auto px-4 py-6 md:p-8">

          <Link 
            to="/"
            className="inline-flex items-center gap-2 rounded-xl bg-blue-50 px-4 py-2 mb-6 text-sm
              font-semibold text-blue-600 hover:bg-blue-100 transition-colors"
          >
            <ArrowLeft className="size-4"/>
            Back to Home
          </Link>

        <h1 className="flex items-center gap-3 text-2xl md:text-3xl font-bold text-slate-900">
          <FilePenLine className="size-10 p-2 rounded-xl bg-blue-100 text-blue-600 shrink-0"/>
          Edit Blog
        </h1>

        <p className="text-sm md:text-base text-slate-500 mb-8 mt-2">
          Update your article.
        </p>
      

        <form noValidate onSubmit={handleSubmit(handleEdit)} className="rounded-2xl border border-slate-200 bg-white p-4 md:p-8 shadow-sm">

            <div className="flex flex-col gap-5">

                <div className="flex flex-col gap-2">
                  <Label>Title</Label>
                  <Input
                    {...register("title")}
                    className="h-11 rounded-xl border-slate-200
                    bg-slate-50 text-slate-800 focus-visible:ring-blue-500"
                  />
                  {errors.title && (
                    <p className="text-red-500 text-sm">
                      {errors.title.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-2">
                  <Label>Description</Label>
                  <Textarea
                    {...register("description")}
                    className="rounded-xl border-slate-200 bg-slate-50
                      text-slate-800 focus-visible:ring-blue-500"
                  />
                  {errors.description && (
                    <p className="text-red-500 text-sm">
                      {errors.description.message}
                    </p>
                  )}

                </div>

                <div className="flex flex-col gap-2">
                  <Label>Image Link</Label>
                  <Input
                    {...register("imageLink")}
                    className="h-11 rounded-xl border-slate-200
                    bg-slate-50 text-slate-800 focus-visible:ring-blue-500"
                  />
                  {errors.imageLink && (
                    <p className="text-red-500 text-sm">
                      {errors.imageLink.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-2">
                  <Label>Content</Label>

                  <Controller
                    name="content"
                    control={control}
                    render={({ field }) => (
                      <RichTextEditor content={field.value} onChange={field.onChange}/>
                    )}
                  />
                  {errors.content && (
                    <p className="text-red-500 text-sm">
                      {errors.content.message}
                    </p>
                  )}
                </div>

                <Button 
                  type="submit"
                  className="w-full sm:w-auto sm:self-start h-11 px-8 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700
                  hover:shadow-md transition-all duration-300"
                >

                  <Save className="size-4"/>
                  Save Changes
                  
                </Button>

              

            </div>
        </form>
      
      </div>
      
  );
}