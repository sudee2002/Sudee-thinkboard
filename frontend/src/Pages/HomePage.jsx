import React, { useEffect, useState } from 'react'
import Navbar from '../Components/Navbar'
import RateLimitedUI from '../components/RateLimitedUI';
import axios from 'axios';
import Toast from 'react-hot-toast';
import NoteCard from '../components/NoteCard';
import api from '../lib/axios';
import NotesNotFound from '../components/NotesNotFound';

const HomePage = () => {
  const [isRateLimited,setISRateLimited] = useState(false);
  const [notes,setNotes] = useState([]);  
  const [loading,setLoading] = useState(true);

  useEffect(() => {
    const fetchNotes = async () => {
      try {
          const res = await api.get("/notes");
          
          console.log(res.data);
          setNotes(res.data);
          setISRateLimited(false);
      } catch (error) {
          console.error('Error fetching notes:', error);
          if (error.response?.status === 429) {
            setISRateLimited(true);
          }else{
            Toast.error("Something went wrong");
          }
      } finally {
          setLoading(false);
      }
      
      
    }
      fetchNotes();


  }  ,[])


  return (
    <div className='min-h-screen'>
      <Navbar/>
     {isRateLimited && <RateLimitedUI/>}

    <div className='max-w-7xl mx-auto p-4 mt-6'>
      {loading && <div className='text-center text-primary py-10' >Loading Notes....</div>}


      {!loading && notes.length === 0 && !isRateLimited && <NotesNotFound/>}
      

      {notes.length >0 && !isRateLimited && (
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
          {notes.map(note => (
            <NoteCard key={note._id} note={note}  setNotes={setNotes}/>
          ))}
        </div>
      )}
    </div>

    </div>
  )
}

export default HomePage;