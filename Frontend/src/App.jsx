

import React, { use, useState,useEffect } from 'react'
import Sidebar from "./Sidebar.jsx"
import ChatWindow from './ChatWindow.jsx'
import MyContext from "./MyContext.jsx"
import {v1 as uuidv1} from "uuid"
import './App.css'
import LoginPopup from './LoginPopUp.jsx'

const App = () => {

  const [prompt , setPrompt] =useState("");
  const [reply ,setReply] = useState(null);
  const [currThreadId , setCurrThreadId] = useState(uuidv1())
  const [prevChats , setPrevChats] = useState([]);
  const [newChat , setNewChat] = useState(true);
  const [allThreds , setAllThreds] = useState([])
    const [token, setToken] = useState("");




  const providerValues = {
    prompt,setPrompt,
    reply,setReply,
    currThreadId ,setCurrThreadId,
    prevChats , setPrevChats ,
    newChat , setNewChat,
    allThreds , setAllThreds
    ,token, setToken,
   
  };
  useEffect(() => {
  const savedToken = localStorage.getItem("token");
  if (savedToken) {
    setToken(savedToken);
  }
}, []);



  const [showLogin , setShowLogin] = useState(false);
  return (
    <div className='app'>
      <MyContext.Provider  value={providerValues}>
          {showLogin?<LoginPopup setShowLogin={setShowLogin}/>:<></>}

        <Sidebar></Sidebar>
        <ChatWindow setShowLogin={setShowLogin}></ChatWindow>
      </MyContext.Provider>
    </div>
  )
}

export default App

