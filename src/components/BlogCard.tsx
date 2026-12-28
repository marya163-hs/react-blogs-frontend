
import { Link, useLocation } from "react-router-dom"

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
  
  const location = useLocation();

  async function handleDelete() {
  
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
  <Card className="group relative mx-auto w-full h-full max-w-sm pt-0 overflow-hidden rounded-2xl border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">


    {/*image of blogs*/}
    <div className="overflow-hidden">
      <img src={image ?? undefined} alt={title} className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-500"></img> 
    </div>

    <CardHeader className="flex flex-col items-start gap-3">
    
      <Badge variant="secondary" className=" rounded-full bg-blue-50 text-blue-700 px-3 py-1">{category}</Badge>
      
      <CardTitle className="text-xl font-bold text-slate-900 line-clamp-2">
        {title}
      </CardTitle>

      <CardDescription className="text-sm leading-6 text-slate-500 line-clamp-3">
        {description}
      </CardDescription>

    </CardHeader>

    <CardFooter className="mt-auto flex w-full flex-col items-start gap-3 px-2 sm:px-4">

      <div className="flex items-center gap-2 w-full">
          <Button asChild size="sm" className="flex-1 rounded-lg bg-blue-600 text-white hover:bg-blue-700 h-9 px-2 text-xs xl:px-3">
            <Link to ={`/blogs/${id}`}
                  state = {{ from: location.pathname + location.search }}
            >Read More</Link>
          </Button>

          {role === "ADMIN" && (
            <div className="flex flex-1 min-w-0 items-center gap-2">

              <Link to={`/blogs/${id}/edit`} className="flex-1">
                <Button variant="outline" className="w-full h-9 px-2 text-xs xl:px-3">Edit</Button>
              </Link>

              <AlertDialogTrigger>

                <Button 
                  variant="destructive"
                  className="flex-1 h-9 px-2 text-xs xl:px-3"
                >
                  Delete
                </Button>

                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>
                      Delete this blog ?
                    </AlertDialogTitle>

                    <AlertDialogDescription>
                      This action cannot be undone.
                    </AlertDialogDescription>
                  </AlertDialogHeader>

                  <AlertDialogFooter>
                    <AlertDialogCancel>
                      Cancle
                    </AlertDialogCancel>

                    <AlertDialogAction onPress={handleDelete} variant="destructive">
                      Delete
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
                  
                
              </AlertDialogTrigger>

            </div>
          )}

      </div>

      <span className="order-first text-xs text-slate-500">
        {date}
      </span>
      
    </CardFooter>

    
  </Card>

  )
}

export default BlogCard