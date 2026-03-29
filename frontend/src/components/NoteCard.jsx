import { PenSquare, PenSquareIcon, Trash2Icon } from 'lucide-react'
import React from 'react'
import { Link } from 'react-router'
import axios from '../lib/axios.js'
import apiInstance from '../lib/axios.js'
import  toast from 'react-hot-toast'
const NoteCard = ({note,setNotes}) => {
   const handleDelete= async  (e,id)=>{
      e.preventDefault();

      if(!window.confirm("Are you sure you wanted to delete")) return;

      try {
         await apiInstance.delete(`/notes/${id}`)
         setNotes((prev)=>prev.filter((note)=>note._id!==id))
         toast.success("Note deleted successfully")
      } catch (error) {
         console.log("Error in deleting the notes",error);
         toast.error("Failed to delete note")
         
      }

   }
  return (
     <Link to={`/note/${note._id}`} 
     className='card bg-base-100 hover:shadow-lg border-t-4 border-solid border-indigo-400 transition-all duration-200' > 
       
       <div className='card-body'>
            <h3 className='card-title text-base-content'>{note.title}</h3>
             <p className='card-title text-base-content' >{note.description}</p>
             <div className='card-actions justify-between items-center mt-4'>
                <span className='text-sm text-base-content/60'>
                    {/* {note.createdAt} */}
                      {new Date(note.createdAt).toLocaleDateString('en-GB', {
                          day: 'numeric',
                          month: 'long',
                        year: 'numeric'
})}
                </span>
                <div className='flex items-center gap-1'>
                    <PenSquareIcon className='size-4' />
                         <button className='btn btn-ghost btn-xs text-error' onClick={(e)=>handleDelete(e,note._id)}>
                            <Trash2Icon/>
                         </button>

                </div>

             </div>
      
             </div>
     </Link>
  )
}

export default NoteCard