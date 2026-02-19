import React, { useEffect, useState } from 'react'
import axios from'axios'
const App = () => {
  const [notes, setNotes] = useState([])
  console.log("hello integration")
  function fetchNotes(){
    axios.get("https://day-8-63sm.onrender.com//api/notes").then((res)=>{
  setNotes(res.data.notes);
})
  }
  useEffect(()=>{
fetchNotes();
  },[])
  function submitHandler(e){
    e.preventDefault()
    const title=e.target.title.value
     const description=e.target.description.value
     console.log(title,description)
    axios.post("https://day-8-63sm.onrender.com//api/notes",{
      title:title,
      description:description

    }).then((res)=>{
console.log(res.data)
fetchNotes()
    })
  }
  function deleteHandler(noteId){
    axios.delete("https://day-8-63sm.onrender.com//api/notes/"+noteId)
    .then(res=>{
      console.log(res.data)
      fetchNotes()
    })
  }
  function updateHandler(noteId){
    axios.patch("https://day-8-63sm.onrender.com//api/notes/"+noteId,{description:"updated Description"})
    .then(res=>{
      console.log(res.data)
      fetchNotes()
    })
  }
  
 
  return (
    <>
    <form className='notes-form' onSubmit={submitHandler}>
      <input name="title" type="text" placeholder="Enter title"></input>
       <input name="description" type="text" placeholder="Enter description"></input>
       <button className='btn'>Submit Notes</button>
       
    </form>
  <div className="notes">
    {notes.map(note=>{
      return <div className="note">
      <h1>{note.title}</h1>
      <p>{note.description}</p>
      <button onClick={()=>{deleteHandler(note._id)}}>Delete</button>
      <button onClick={()=>{updateHandler(note._id)}}>update</button>
    </div>
    })
  }
  </div>
  </>
  )

}
export default App