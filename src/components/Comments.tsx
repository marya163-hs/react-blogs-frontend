import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Link } from "react-router-dom";
import { UserRound, MessageCircle} from "lucide-react";
import useAuthStore from "../store/authStore";

import { toast } from "sonner";

import type React from "react";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

interface CommentsProps {
  blogId : number | string
}

interface Comment {
  id:number;
  authorId: number;
  blogId: number;
  content: string;
  createdAt:string;
  updatedAt: string;
  author: {
    id:number;
    email: string;
  }
}

export default function Comments({ blogId }: CommentsProps) {

  const [comments, setComments] = useState<Comment[]>([]);
  const [content, setContent] = useState<string>("");

  const token = localStorage.getItem("token");

  const user = useAuthStore((state)=>state.user);


  const [editingId , setEditingId] =useState<number | null>(null);
  const [editContent , setEditContent]=useState<string>("");


  async function fetchcomments(){

    try{

      const response= await fetch(`http://localhost:5000/api/blogs/${blogId}/comments`);
      const result = await response.json();

      if (result.success){
        setComments(result.data)
      }

    }catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    fetchcomments(); 
  }, [blogId]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
  
    const response = await fetch(
      "http://localhost:5000/api/comments",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          blogId: Number(blogId),
          content
        })
      }
    );
  
    if (response.ok) {
      setContent("");
      await fetchcomments();
      toast.success("comment posted successfully")
    } else {
      toast.error("Failed to post comment");
    }
  }

  async function handleDelete(id: number){


    const response = await fetch (`http://localhost:5000/api/comments/${id}`,{
      method:"DELETE",
      headers: {Authorization : `Bearer ${token}`}
    });

    if (response.ok) {
      setComments(comments.filter(comment => comment.id !== id));
      toast.success("comment deleted successfully")
    }else{
      toast.error ("failed to delete comment.")
    }
  }

  async function handleEdit(id: number){
    if (!editContent.trim()) return;

    const response = await fetch(`http://localhost:5000/api/comments/${id}`,{
      method:"PUT",
      headers: {
        "Content-Type":"application/json",
        Authorization:`Bearer ${token}`
      },
      body:JSON.stringify({
        content: editContent
      })
    });
    if (response.ok) {
      await fetchcomments();
      setEditingId(null);
      toast.success("comment updated successfully")
    }else{
      toast.error ("failed to edit comment")
    }
  }


  return (
    <div className="mt-14 pt-10 max-w-4xl border-t border-slate-200 mx-auto">
  
      <h2 className="flex items-center gap-3 text-2xl font-bold mb-6 text-slate-900 md:text-3xl">
        Comments

        <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-600">
          {comments.length}
        </span>
      </h2>

      {token ? (
        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-3 mb-8 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6"
        >
          <Textarea
            placeholder="Write your comment..."
            value={content}
            onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setContent(e.target.value)}
            required
            className=" resize-y rounded-xl border-slate-200 bg-slate-50 text-slate-800 focus-visible:ring-blue-500"
          />
          <div className="flex justify-end">
            <Button type="submit" className="px-4 py-4 bg-blue-900 font-semibold text-white hover:bg-blue-700">
              Post Comment
            </Button>

            </div>
        </form>

      ) : (

        <div className="flex flex-col items-center gap-3 rounded-2xl border border-slate-200 bg-white p-6 mb-8 text-center">

          <MessageCircle className="size-12 p-3 rounded-full bg-blue-50 text-blue-600"/>

          <h3 className="text-lg font-semibold text-slate-900">
            Join the conversation
          </h3>
          
          <p className="text-sm text-slate-500">
            Login to share your thoughts about this article.
          </p>

          <Link to="/login">
            <Button className="rounded-xl bg-blue-600 text-white px-6 hover:bg-blue-700">
              Login to comment
            </Button>
          </Link>

        </div>

      )}
  
      {comments.length === 0 && (
        <p>No comments yet.</p>
      )}

      <div className="space-y-4">
          {comments.map((comment) => (
            <div key={comment.id} className="border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md rounded-2xl p-4 sm:p-6 mb-4 duration-300">

              <div className="flex items-center gap-3 mb-4">
                <UserRound className="size-11 p-2.5 rounded-full bg-blue-50 text-blue-600 shrink-0"></UserRound>

                <div className="min-w-0">

                  <p className="text-sm md:text-base font-semibold break-all">
                    {comment.author.email}
                  </p>

                  <p className="text-sm text-gray-600">
                    {new Date(comment.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </div>

              {editingId === comment.id ? (
                <div className="flex flex-col gap-3">

                  <Textarea value={editContent} onChange={(e:React.ChangeEvent<HTMLTextAreaElement>) => setEditContent(e.target.value)}/>

                  <div className="flex gap-2">

                    <Button onClick={()=> handleEdit(comment.id)}>
                      Save
                    </Button>

                    <Button variant="outline" onClick={() => setEditingId(null)}>
                      Cancel
                    </Button>
                  </div>
                </div>
              ):(
                <p className="wrap-break-word whitespace-pre-wrap text-slate-700 text-sm md:text-base leading-7">
                  {comment.content}
                </p>
              )}

              {user && user.id === comment.authorId && (
                <Button variant="outline" size="sm" className="mt-4 mr-2 rounded-lg border-blue-200 bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white transition-colors duration-300" onClick={()=> {
                  setEditingId(comment.id);
                  setEditContent(comment.content);
                }}
                >
                  Edit
                </Button>
              )}

              {user && ( user.id === comment.authorId || user.role ==="ADMIN" ) && (
                <AlertDialogTrigger>

                    <Button 
                      variant="destructive"
                      className="mt-4 rounded-lg border border-red-200 bg-red-50 text-red-600 hover:bg-red-600 hover:text-white transition-colors duration-300"
                    >
                      Delete
                    </Button>
        
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>
                          Delete this comment ?
                        </AlertDialogTitle>
        
                        <AlertDialogDescription>
                          Are you sure you want to Delete this comment?
                        </AlertDialogDescription>
                      </AlertDialogHeader>
        
                      <AlertDialogFooter>
                        <AlertDialogCancel>
                          Cancel
                        </AlertDialogCancel>
        
                        <AlertDialogAction onPress={()=> handleDelete(comment.id)} variant="destructive">
                          Delete
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                      
                    
                </AlertDialogTrigger>
    
              
              )}
      
            </div>
          ))}

      </div>
  
    </div>
  );

}