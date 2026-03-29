import express from 'express'
import { createNotes, getAllNotes, updateNotes,deleteNotes, getNotesById } from '../controllers/notes.controller.js'
const router= express.Router()

router.get("/",getAllNotes)

router.get("/:id",getNotesById)


router.post("/",createNotes)

router.put("/:id",updateNotes)

router.delete("/:id",deleteNotes)

export default router