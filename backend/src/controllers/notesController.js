import Note from "../models/Note.js";

export const getAllNotes = async (req, res) => {
  try{
    const notes = await Note.find().sort({createdAt: -1});//latest notes first
    res.status(200).json(notes);
  }
  catch(error){
    console.error("Error in getAllNotes controller:", error);
    res.status(500).json({message: "internal Server Error"});
  }
  
    };

//res.status(200).send('You just fetched the notes')

/* export async function getAllNotes(req, res) {
   res.status(200).send('You just fetched the notes')
   };
   */
export const getNoteByID = async (req, res) => {
  try{
    const note = await Note.findById(req.params.id);
    if(!note){
      return res.status(404).json({message: "note not found"});
    }
    res.status(200).json(note);
  }
  catch(error){
    console.error("Error in getNoteByID controller:", error);
    res.status(500).json({message: "internal Server Error"});
  }
  
    };



  export const createNotes =  async (req, res) => {
    try{
      const { title, content } = req.body;
      const note = new Note({ title, content });
      const savedNote = await note.save();
      res.status(201).json(savedNote);

    }
    /*    try{
      const { title, content } = req.body;
      const newNote = new Note({ title, content });
      await newNote.save();
      res.status(201).json({message:'note created successfully'});

    }*/
    catch(error){
      console.error("Error in createNotes controller:", error);
    res.status(500).json({message: "internal Server Error"});
      
    }
    };
//res.status(201).json({message:'notes created successfully'});
  export const updateNotes = async (req, res) => {
    try{
      const {title, content} = req.body
      const updatedNotes = await Note.findByIdAndUpdate(req.params.id, {title, content},{new:true});
      if(!updatedNotes){
        return res.status(404).json({message: "note not found"});
      }
      res.status(200).json({message:'note updated successfully'});
    }
    catch(error){
      console.error("Error in updatedNotes controller:", error);
    res.status(500).json({message: "internal Server Error"});
      
    }
  
    };
//res.status(200).json({message:'notes updated successfully'});
  export const deleteNotes =async (req, res) => {
    try{
      const deletedNote = await Note.findByIdAndDelete(req.params.id);
      if(!deletedNote){
      return res.status(404).json({message: "note not found"});
    };
    res.status(200).json({message:'note deleted successfully'});
    }
    catch(error){
      console.error("Error in deleteNotes controller:", error);
    res.status(500).json({message: "internal Server Error"});
    }
  }

    //res.status(200).json({message:'note deleted successfully'});