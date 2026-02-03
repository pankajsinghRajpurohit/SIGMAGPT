import React, { useContext, useEffect, useState } from 'react'
import "./ChatWindow.css"
import Chat from "./chat.jsx"
import MyContext from './MyContext.jsx'
import {ClockLoader} from "react-spinners";


const ChatWindow = ({setShowLogin}) => {
  const {prompt , setPrompt , reply ,setReply, setNewChat, setToken, token,currThreadId ,setCurrThreadId,prevChats,setPrevChats,setAllThreds} = useContext(MyContext);
  const [loader , setLoader] = useState(false)
  const [clockDiv , setClockDiv] = useState(false);
      const [isOpen, setIsOpen] = useState(false);


  const getReply = async ()=>{
    setNewChat(false)
    console.log("msg" , prompt , "threadId" , currThreadId)
    setLoader(true);
    setClockDiv(true);
    if (!token) {
    setShowLogin(true); 
      setLoader(false)
        setClockDiv(false)
        setNewChat(true)
         setPrompt(""); // open signup/login popup
    return;              // stop chat request
  }
    const options = {
      method: "POST",
      headers: {
        "Content-Type" : "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`
      },
      body: JSON.stringify ({
        message : prompt ,
        threadId : currThreadId
      } )
    };
    try{
        const response = await fetch("http://localhost:8080/api/chat",options);
        const res = await response.json();
        console.log(res)
        setReply(res.reply)
        setLoader(false)
        setClockDiv(false)
    }catch(err){
       console.log(err)
    }
  }

   const handleProfileClick = () => {
        setIsOpen(!isOpen);
    }
  


  // Append new chat to prevchats
  useEffect(()=>{
       if(prompt && reply){
        setPrevChats( prevChats=>([
          ...prevChats , {
            role:"user",
            content:prompt
          },{
            role:"assistant",
            content:reply
          }]
        ))
       }
       setPrompt("");
  },[reply]);

  // const navigate = useNavigate();
    const logout = ()=>{
      localStorage.removeItem("token");
      setToken("");
      setPrevChats([])
      setAllThreds([])
      // navigate("/");
      setIsOpen(false)
    }
  return (
    < div className='chatWindow'>
      <div className="navbar">
               <span> SigmaGpt<i className="fa-solid fa-angle-down"></i></span>
               {!token ? 
               <button className='signbtn' onClick={()=>setShowLogin(true)}> <a href="#home">sign in</a></button>
               :
               <div className="userIconDiv" onClick={handleProfileClick}>
                <span><i className="fa-regular fa-user userIcon"></i></span>
               </div>
               }
      </div>
        {
                isOpen && 
                <div className="dropDown">
                    <div className="dropDownItem"><i class="fa-solid fa-gear"></i> Settings</div>
                    <div className="dropDownItem"><i class="fa-solid fa-cloud-arrow-up"></i> Upgrade plan</div>
                    <div onClick={logout} className="dropDownItem"><i class="fa-solid fa-arrow-right-from-bracket"></i> Log out</div>
                </div>
            }

      <Chat></Chat>

     {clockDiv &&   <div className="clockDiv">
  <ClockLoader  loading={loader} color="#838a95ff"
></ClockLoader>
      </div> }
    
<div className="chatInput">
           <div className="inputBox">
               <input type="text" placeholder='Ask anything' value={prompt} onChange={(e)=>{setPrompt(e.target.value)}} 
               onKeyDown={(e )=> e.key === "Enter" ? getReply() : ""} >
                
               </input>
               <div id='submit' onClick={getReply} ><i className="fa-solid fa-paper-plane"></i></div>
           </div>
           <p className="info">SigmaGpt can make mistakes. Check important ingo. See Cookie Prefrences</p>
</div>
    </div>
  )
}

export default ChatWindow
