"use client"
import React, { useState } from 'react'

const page = () => {
  const[title , settitle] = useState("")
  const[description , setdescription] = useState("")
  const[tasks , settasks] = useState([])

  const submitHandler = function(e){
    e.preventDefault();
    const newTask = { title, description };
    settasks([...tasks, newTask]);
    settitle("");
    setdescription("");

  }
  const deleteHandler = function(index){
    const updatedTasks = tasks.filter((_, i) => i !== index);
    settasks(updatedTasks);
  }

let renderTask = <h2>No tasks available</h2>

if (tasks.length > 0) {
  renderTask = tasks.map((task, index) => (
    <li key={index} className='border-b p-2'>
      <h3 className='font-bold'>{task.title}</h3>
      <p>{task.description}</p>
      <button className='bg-red-500 text-white p-2 m-2' onClick={() => deleteHandler(index)}>Delete</button>
    </li>
  ));
}

  return (
    <>
     <h1 className='bg-black text-white p-5 text-2xl font-bold text-center'>
     
     Harsh's ToDo</h1>

     <form onSubmit={submitHandler}>
       
       <input type="text" placeholder="Add a new task" className="border-2 m-5 p-2 w-full " value={title}  onChange={function(e){settitle(e.target.value)}}/>
       <input type="text" placeholder="Add description" className="border-2 m-5 p-2 w-full " value={description} onChange={(e)=>{setdescription(e.target.value)}}/>

      <button className='bg-black text-white p-2 m-5 w-full font-bold'>
      Add Task</button>

</form>
 <hr />
 
 <div className='p-8 bg-slate-200'>
 <ul>{renderTask}</ul>
  </div>


    </>
  )
}

export default page
