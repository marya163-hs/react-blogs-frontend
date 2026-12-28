import {useEditor, EditorContent} from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit"
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useEffect } from "react";
import { useState } from "react";

import { TableKit } from "@tiptap/extension-table";

import type React from "react";

interface EditorProps {
  content: string;
  onChange: (value: string)=> void;
}

export default function RichTextEditor ({ content, onChange}: EditorProps ) {

  const [url, setUrl]=useState<string>("");
  const [showLink, setShowLink]=useState<boolean>(false);

  const editor = useEditor({
    extensions: [StarterKit, TableKit],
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

  const text= editor.getText().trim();

  const wordCount= text ? text.split(/\s+/).length : 0;

  const addLink = () => {

    if (!url.trim()) return;

    editor.chain().focus().setLink({href: url}).run();

    setUrl("");
    setShowLink(false)
  }

  return (
    <div className="border border-slate-200 bg-slate-50 p-3 md:p-4 focus-within:border-blue-400 rounded-xl transition-colors">

      <div className="flex flex-wrap gap-3 md:gap-4 border-b border-slate-200 pb-3 mb-3">
        <Button type="button" variant="outline" data-active={editor.isActive("bold")} size="sm" onClick={()=> editor.chain().focus().toggleBold().run()} className="data-[active=true]:bg-blue-600 data-[active=true]:text-white data-[active=true]:hover:bg-blue-700 transition-colors">B</Button>
        <Button type="button" variant="outline" data-active={editor.isActive("italic")} size="sm" onClick={()=> editor.chain().focus().toggleItalic().run()} className="data-[active=true]:bg-blue-600 data-[active=true]:text-white data-[active=true]:hover:bg-blue-700 transition-colors">I</Button>
        <Button type="button" variant="outline" data-active={editor.isActive("heading",{level:1})} size="sm" onClick={()=> editor.chain().focus().toggleHeading({level:1}).run()} className="data-[active=true]:bg-blue-600 data-[active=true]:text-white data-[active=true]:hover:bg-blue-700 transition-colors">H1</Button>
        <Button type="button" variant="outline" data-active={editor.isActive("heading",{level:2})} size="sm" onClick={()=> editor.chain().focus().toggleHeading({level:2}).run()} className="data-[active=true]:bg-blue-600 data-[active=true]:text-white data-[active=true]:hover:bg-blue-700 transition-colors">H2</Button>
        <Button type="button" variant="outline" data-active={editor.isActive("heading",{level:3})} size="sm" onClick={()=> editor.chain().focus().toggleHeading({level:3}).run()} className="data-[active=true]:bg-blue-600 data-[active=true]:text-white data-[active=true]:hover:bg-blue-700 transition-colors">H3</Button>
        <Button type="button" variant="outline" data-active={editor.isActive("link")} size="sm" onClick={()=> setShowLink (!showLink)} className="data-[active=true]:bg-blue-600 data-[active=true]:text-white data-[active=true]:hover:bg-blue-700 transition-colors">Link</Button>
        <Button type="button" variant="outline" data-active={editor.isActive("table")} size="sm" onClick={()=> editor.chain().focus().insertTable({ rows:3, cols:3, withHeaderRow: true}).run()} className="data-[active=true]:bg-blue-600 data-[active=true]:text-white data-[active=true]:hover:bg-blue-700 transition-colors">Table</Button>
        <Button type="button" variant="outline" data-active={editor.isActive("bulletList")} size="sm" onClick={()=> editor.chain().focus().toggleBulletList().run()} className="data-[active=true]:bg-blue-600 data-[active=true]:text-white data-[active=true]:hover:bg-blue-700 transition-colors">List</Button>
      </div>

      {showLink && (
        <div className="flex gap-2 mb-3">
          <Input placeholder="Enter URL" value={url} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setUrl (e.target.value)}/>

          <Button type="button" onClick={addLink}> Add Link</Button>

        </div>
      )}

      <EditorContent editor={editor} 
          className="
            [&_h1]:text-3xl
            [&_h2]:text-2xl
            [&_h3]:text-xl 
            [&_ol]:list-decimal 
            [&_ol]:list-inside 
            [&_ol]:pl-6
            [&_ul]:list-disc
            [&_ul]:list-inside 
            [&_ul]:pl-6
            [&_li]:list-item
            [&_li>p]:inline
            [&_li]:my-1
            [&_p]:mb-4 
            [&_table]:w-full 
            [&_table]:border-collapse 
            [&_td]:border 
            [&_td]:border-gray-400 
            [&_td]:p-2 [&_th]:border 
            [&_th]:border-gray-400 
            [&_th]:p-2 
            [&_th]:bg-gray-100
            [&_a]:text-blue-600
            [&_a]:underline "/>

      <p className="text-xs text-slate-500 text-right mt-3 pt-3 border-t border-slate-200">
        Words : {wordCount}
      </p>
    </div>
  )
}