import React, { useContext, useEffect } from 'react'
import "./Sidebar.css"
import sigmagpt from "./assets/sigmagpt.png"
import { useState } from 'react'
import {v1 as uuidv1} from "uuid"
import MyContext from './MyContext'

const Sidebar = () => {

  const {allThreds , setAllThreds, setNewChat , setPrompt,setReply ,setCurrThreadId,setPrevChats ,currThreadId} = useContext(MyContext);
  const token = localStorage.getItem("token");
const getAllThreds = async ()=>{

  try{
         const response = await fetch("http://localhost:8080/api/thread", {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
     if (!response.ok) {
      throw new Error(`HTTP error ${response.status}`);
    }
     const res = await response.json();
     const filterData = res.map(thread =>({threadId : thread.threadId , title : thread.title}))
     console.log(filterData);
     setAllThreds(filterData)
  }catch(err){
    console.log(err);
  }
}

const createNewChat = ()=>{
  setNewChat(true);
  setPrompt("");
  setReply(null);
  setCurrThreadId(uuidv1());
  setPrevChats([])
}

const changeThread =async (newThreadId)=>{
  setCurrThreadId(newThreadId);
  try{
       const response = await fetch(
      `http://localhost:8080/api/thread/${newThreadId}`,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      }
    );
      const res = await response.json();
      console.log(res);
      setPrevChats(res);
      setNewChat(false);
      setReply(null)
  }catch(err){
          console.log(err);
  }
}
  const deleteThread = async (threadId) => {
        try {
            const response = await fetch(`http://localhost:8080/api/thread/${threadId}`, {method: "DELETE",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      });
            const res = await response.json();
            console.log(res);

            //updated threads re-render
            setAllThreds(prev => prev.filter(thread => thread.threadId !== threadId));

            if(threadId === currThreadId) {
                createNewChat();
            }

        } catch(err) {
            console.log(err);
        }
    }



useEffect(() => {
  if (token) {
    getAllThreds();
  } else {
    setAllThreds([]);
  }
}, [token, currThreadId]);


  return (
    <section className='sidebar'>
      {/* new chat btn */}


      
      <button onClick={createNewChat}>
        <img src={sigmagpt} alt="logo" className='logo'/>
        <span className='newChat'>New Chat<i className="fa-solid fa-pen-to-square"></i></span>
      </button>
    

      {/* history  */}
      <ul className='history'>
       {
        allThreds?.map((thread ,idx)=>(
          <li key={idx} onClick={(e) =>changeThread(thread.threadId)}className={thread.threadId === currThreadId ? "highlighted": " "}
          > {thread.title} 
           <i className="fa-solid fa-trash" onClick={(e)=> {
            e.stopPropagation(); //event bubling stop;
            deleteThread(thread.threadId);
             }}></i> 
 </li>
        ))
       }
      </ul>

      {/* sign  */}
      <div className="sign">
        <p>By PMR &hearts;</p>
      </div>
    </section>
  )
}

export default Sidebar
