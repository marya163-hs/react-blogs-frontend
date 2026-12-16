
import { Link } from "react-router-dom"

//from shadcn

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

import { toast } from "sonner";

interface BlogCardProps {
  id:number;
  title:string;
  description:string;
  image?: string | null;
  category?: string;
  date: string;
  role?: string;
  onDelete: () => Promise<void>;
}


{/*this component use props for each blog information*/}
function BlogCard ({id , title , description , image , category , date , role, onDelete}: BlogCardProps) {

  async function handleDelete() {

    const confirmed = window.confirm(
      "Are you sure you want to delete this blog?"
    );
  
    if (!confirmed) return;
  
    const token = localStorage.getItem("token");
  
    const response = await fetch(
      `http://localhost:5000/api/blogs/${id}`,
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
  
    if (response.ok) {
      toast.success("Blog deleted successfully");
      await onDelete();
    } else {
      toast.error("Delete failed");
    }
  }

  return (

  //main container for blogs cards
  <Card className="relative mx-auto w-full max-w-sm pt-0">


    {/*image of blogs*/}
    <div className="overflow-hidden">
      <img src={image ?? undefined} alt={title} className="w-full h-82 object-cover group-hover:scale-105 transition duration-500"></img> 
    </div>

    <CardHeader className="flex flex-col items-start gap-3">
    
      <Badge variant="secondary" className="bg-blue-100 text-blue-700">{category}</Badge>
      
      <CardTitle>
        {title}
      </CardTitle>

      <CardDescription>
        {description}
      </CardDescription>

    </CardHeader>

    <CardFooter className="flex w-full justify-between items-center">

      <Button asChild className="bg-blue-600 text-white">
        <Link to ={`/blogs/${id}`}>Read More</Link>
      </Button>

      {role === "ADMIN" && (
        <div className="flex items-center gap-2">

          <Link to={`/blogs/${id}/edit`}>
            <Button variant="outline">Edit</Button>
          </Link>

          <Button variant="destructive" onClick={handleDelete}>
            Delete
          </Button>

        </div>
      )}

      <span className="text-sm text-gray-500">
        {date}
      </span>
      
    </CardFooter>

    
  </Card>

  )
}

export default BlogCard