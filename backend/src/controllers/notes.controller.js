import {Note} from '../models/notes.model.js'

export  const getAllNotes=async (req,res)=>{
    try {

      const notes= await Note.find().sort({createdAt:-1});
      res.status(200).json(notes)

    } catch (error) {

    console.log("error in controller",error);
      res.status(500).json({message:"internal server error"})
    }
}

export const getNotesById=async (req,res) => {
    try {
       const {title,description}=req.body;
       const notesById= await Note.findById(req.params.id)

       if(!notesById) return res.status(404).json({message: "notes not found"})
    return res.status(200).json(notesById)
      } catch (error) {
      console.log("error in controller",error);
      res.status(500).json({message:"internal server error"})
    }   
}


export const createNotes=async (req,res)=>{
  try {
    const {title,description} = req.body;
    const note= new Note({title,description})

   const savedNote= await note.save()
    res.status(201).json(savedNote)
    
  } 
  catch (error) {
    console.log("error in controller",error);
      res.status(500).json({message:"internal server error"})
  }
}

export const updateNotes=async (req,res)=>{
   try {

      const {title,description} = req.body
    const updatedNote=await Note.findByIdAndUpdate
    (req.params.id,{title,description}
      ,{new:true}
   )
     
    if(!updatedNote) return res.status(404).json({message:"Note not found"})
    
      res.status(200).json(updatedNote)
   } 
   
    catch(error) {
          console.log("error in controller",error);
      res.status(500).json({message:"internal server error"})
   }
}

export const deleteNotes=async (req,res)=>{
try {
          const {title,description}= req.body;
          const deletedNote= await Note.findByIdAndDelete(req.params.id,{title,description})
     
          if(!deletedNote) return res.status(404).json({message:"Note not found"})

          return res.status(201).json({message:"note deleted sucessfully"})

} catch (error) {
  console.log("error in controller",error);
      res.status(500).json({message:"internal server error"})
}
}

