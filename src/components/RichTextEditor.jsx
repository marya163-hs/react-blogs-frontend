import {useEditor, EditorContent} from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit"
import { Button } from "@/components/ui/button";
import { useEffect } from "react";

export default function RichTextEditor ({ content = "", onChange}) {
  const editor = useEditor({
    extensions: [StarterKit],
    content: content,
    onUpdate: ({ editor }) => {onChange (editor.getHTML());
    },
    editorProps:{
      attributes: {
        class: "min-h-[200px] outline-none", 
      }
    }
  })

  useEffect(() => {
    if (editor && editor.getHTML() !== content) {
      editor.commands.setContent(content, {
        emitUpdate: false
      });
    }
  }, [content, editor]);
  
  if (!editor){
    return null;
  }

  return (
    <div className="border rounded-md p-3">

      <div className="flex gap-4 border-b pb-2 mb-3">
        <Button type="button" variant="outline" size="sm" onClick={()=> editor.chain().focus().toggleBold().run()}>B</Button>
        <Button type="button" variant="outline" size="sm" onClick={()=> editor.chain().focus().toggleItalic().run()}>I</Button>
        <Button type="button" variant="outline" size="sm" onClick={()=> editor.chain().focus().toggleHeading({level:1}).run()}>H1</Button>
        <Button type="button" variant="outline" size="sm" onClick={()=> editor.chain().focus().toggleBulletList().run()}>List</Button>
      </div>

      <EditorContent editor={editor} className="[&_h1]:text-3xl [&_ol]:list-decimal [&_ol]:pl-4 [&_ul]:list-disc [&_ul]:pl-4 [&_p]:mb-4"/>
    </div>
  )
}