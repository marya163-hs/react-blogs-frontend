import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Link } from "react-router-dom";
import { UserRound } from "lucide-react";

export default function Comments({ blogId }) {

  const [comments, setComments] = useState([]);
  const [content, setContent] = useState("");

  const token = localStorage.getItem("token");

  const [user , setUser] = useState(null);


  const [editingId , setEditingId] =useState(null);
  const [editContent , setEditContent]=useState("");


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

  async function handleSubmit(e) {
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
    } else {
      alert("Failed to post comment");
    }
  }

  async function handleDelete(id){
    if (!confirm ("Delete this comment?")) return;

    const response = await fetch (`http://localhost:5000/api/comments/${id}`,{
      method:"DELETE",
      headers: {Authorization : `Bearer ${token}`}
    });

    if (response.ok) {
      setComments(comments.filter(comment => comment.id !== id));
    }else{
      alert ("failde to delete comment.")
    }
  }

  async function handleEdit(id){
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
    }else{
      alert ("failed to edit comment")
    }
  }


  return (
    <div className="mt-10 pt-6 max-w-2xl mx-auto">
  
      <h2 className="text-2xl font-bold mb-6">
        Comments
      </h2>

      {token ? (
        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-3 mb-6"
        >
          <Textarea
            placeholder="Write your comment..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
          />
          <div className="flex justify-end">
            <Button type="submit" className="px-4 py-4 bg-blue-900">
              Post Comment
            </Button>

            </div>
        </form>

      ) : (
        <Link to ="/login">
          <Button className="w-full mb-6">
            Login to post a comment
          </Button>
        </Link>

      )}
  
      {comments.length === 0 && (
        <p>No comments yet.</p>
      )}

      <div className="space-y-4">
          {comments.map((comment) => (
            <div key={comment.id} className="border rounded-lg p-4 mb-4">

              <div className="flex items-center gap-3 mb-4">
                <UserRound className="w-8 h-8 text-blue-600 shrink-0"></UserRound>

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

                  <Textarea value={editContent} onChange={(e) => setEditContent(e.target.value)}/>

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
                <p className="break-words">
                  {comment.content}
                </p>
              )}

              {user && user.id === comment.authorId && (
                <Button variant="outline" size="sm" className="mt-3 mr-2" onClick={()=> {
                  setEditingId(comment.id);
                  setEditContent(comment.content);
                }}
                >
                  Edit
                </Button>
              )}

              {user && ( user.id === comment.authorId || user.role ==="ADMIN" ) && (
                <Button variant = "destructive" size="sm" className="mt-3" onClick={() => handleDelete(comment.id)}>
                  Delete
                </Button>
              
              )}
      
            </div>
          ))}

      </div>
  
    </div>
  );

}