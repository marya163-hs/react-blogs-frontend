import { useState, useEffect } from "react";

import {
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

import RichTextEditor from "./RichTextEditor";



export default function EditBlog({id , onEdit}) {

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [content, setContent] = useState("");
  const [imageLink, setImageLink] = useState("");
  const token = localStorage.getItem("token");

  useEffect(() => {

    async function init(){

      try{
        const response = await fetch (`http://localhost:5000/api/blogs/${id}`)

        const result = await response.json();

        if (result.success){
          setTitle(result.data.title);
          setDescription(result.data.description);
          setContent(result.data.content);
          setImageLink(result.data.imageLink || "");
        }
      }catch (error){
        console.log(error);
        
      }
    }

    init();
     
  
  }, [id]);

  async function handleEdit() {

    const response = await fetch(
      `http://localhost:5000/api/blogs/${id}`,
      {
        method: "PUT",
  
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
  
        body: JSON.stringify({
          title,
          description,
          content,
          imageLink : imageLink || null
        }),
      }
    );
  
    if (response.ok) {
      alert("Blog updated successfully");
      await onEdit();
    } else {
      alert("Update failed");
    }
  }

  return (
    <SheetTrigger>

      <Button variant="outline">Edit</Button>

      <SheetContent side="right" className="overflow-y-auto">
        <SheetHeader>
          <SheetTitle>Edit Blog</SheetTitle>

          <SheetDescription>
            Update your article.
          </SheetDescription>
        </SheetHeader>

        <div className="flex flex-col gap-5 px-4">

            <div className="flex flex-col gap-2">
              <Label>Title</Label>
              <Input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>

            <div className="flex flex-col gap-2">
              <Label>Description</Label>
              <Textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

            <div className="flex flex-col gap-2">
              <Label>Image Link</Label>
              <Input
                value={imageLink}
                onChange={(e) => setImageLink(e.target.value)}
              />
            </div>

            <div className="flex flex-col gap-2">
              <Label>Content</Label>

              <RichTextEditor
                content={content}
                onChange={setContent}
              />
            </div>

            <Button onClick={handleEdit}>Save Changes</Button>

        </div>

      </SheetContent>

    </SheetTrigger>
  );
}