import React, { useEffect, useState } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'  
import apiInstance from '../lib/axios'
import toast from 'react-hot-toast'
import { LoaderIcon, ArrowLeftIcon, Trash2Icon } from 'lucide-react'

const Detail = () => {
  const [note,setNote]=useState(null)
  const [loading,setLoading]=useState(true)
  const[saving,setSaving]=useState(false)

  const navigate= useNavigate()
  const {id} = useParams()
  console.log(id);
  

    useEffect(()=>{
       const fetchNote= async()=>{
        try {
          const res= await apiInstance.get(`/notes/${id}`)
          console.log(res.data)
          setNote(res.data)
          
          
        } catch (error) {
          console.log("error in fetching the data",error);
          
          toast.error("Failed to fetch note")
          
        }
        finally{
          setLoading(false)
        }
       }
       fetchNote();
       console.log("error in useffect");
       
    },[id])  
     
      console.log("error here 2");
      
   if(loading){
    return(
      <div className='min-h-screen bg-base-200 flex items-center justify-center'>
       <LoaderIcon className='animate-spin size-10' />
      </div>
    )
   }

   const handleDelete=async ()=>{
    if(!window.confirm("Are you sure want to delete this note ?")) return;
    try {
        await apiInstance.delete(`/notes/${id}`)
        toast.success("Note deleted successfully")
        navigate('/')
    } catch (error) {
      console.log("Error in deleting the note",error);
      toast.error("Failed to delete note")
       
    }

   }
 const handleSave= async ()=>{
  if(!note.title.trim() || !note.description.trim()){
    toast.error("please add title or content")
    return;
  }
   setSaving(true)
   try { 
    await apiInstance.put(`/notes/${id}`,note)
    toast.success("Note updated sucessfully")
    navigate('/')
    
   } catch (error) {
    console.log("Error while updating the detail", error);
    toast.error("Failed to update data")
    
    
   }

   finally{
      setSaving(false)
   }
   }

  if (!note) {
    return (
      <div className="min-h-screen bg-base-200 flex flex-col items-center justify-center">
        <div className="text-center text-error mb-4">Note not found.</div>
        <Link to="/" className="btn btn-ghost">
          <ArrowLeftIcon className="h-5 w-5" />
          Back to Notes
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-base-200 via-base-100 to-base-200 py-12 px-4 sm:px-6 lg:px-8 flex flex-col items-center">
      <div className="max-w-3xl w-full mx-auto">
        <div className="flex items-center justify-between mb-8">
          <Link 
            to={"/"} 
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-base-100 shadow-sm border border-base-content/5 hover:shadow-md hover:-translate-y-0.5 transition-all text-base-content/70 hover:text-primary font-medium"
          >
            <ArrowLeftIcon className="size-5" />
            Back to Notes
          </Link>
          <button 
            onClick={handleDelete} 
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-error/10 text-error hover:bg-error hover:text-error-content shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all font-medium"
          >
            <Trash2Icon className="size-5" />
            Delete
          </button>
        </div>

        <div className="card bg-base-100 shadow-2xl border border-base-content/5 overflow-hidden">
          <div className="bg-primary/5 border-b border-primary/10 px-8 py-8 transition-colors focus-within:bg-primary/10">
            <input
              type="text"
              placeholder="Note Title"
              className="w-full bg-transparent text-4xl font-extrabold text-base-content placeholder:text-base-content/30 focus:outline-none"
              value={note.title}
              onChange={(e) => setNote({ ...note, title: e.target.value })}
            />
          </div>

          <div className="card-body p-8">
            <textarea
              placeholder="Start writing your note here..."
              className="w-full bg-transparent resize-none text-xl text-base-content/80 leading-relaxed placeholder:text-base-content/30 focus:outline-none min-h-[400px]"
              value={note.description}
              onChange={(e) => setNote({ ...note, description: e.target.value })}
            />

            <div className="pt-6 mt-4 border-t border-base-200/50 flex justify-end">
              <button 
                className="btn btn-primary px-8 text-lg rounded-xl shadow-lg shadow-primary/30 hover:shadow-primary/50 hover:-translate-y-0.5 transition-all"
                disabled={saving} 
                onClick={handleSave}
              >
                {saving ? (
                  <>
                    <span className="loading loading-spinner"></span>
                    Saving...
                    
                  </>
                ) : (
                  "Save Changes"
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Detail