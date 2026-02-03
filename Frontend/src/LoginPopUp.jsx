import React, { useContext, useState } from 'react'
import './LoginPopup.css'
//import { assets } from '../../assets/frontend_assets/assets'
//import { StoreContext } from '../../context/StoreContext'
import axios from "axios"
import MyContext from './MyContext'

const LoginPopup = ({setShowLogin}) => {
   
   const {setToken,token}= useContext(MyContext);
   
   const [currState ,setCurrState] = useState("Login")
      const url = "http://localhost:8080";
   const [data ,setData] = useState({
      name: "",
      password : "",
      email : ""
    })

    const onChangeHandler = (event )=>{
       const name =event.target.name;
       const value = event.target.value;
       setData(data=>({...data , [name]:value})) 
    }

    const onLogin = async (event)=>{
       event.preventDefault();
       let newUrl = url;

       if(currState==="Login"){
         newUrl += "/api/user/login"
       }
       else{
         newUrl += "/api/user/signup"
       }

       const response = await axios.post(newUrl ,data);

       if(response.data.success){
         setToken(response.data.token);
         localStorage.setItem("token",response.data.token);
         setShowLogin(false)
         
       }
       else{
         alert(response.data.message)
       }
    }
   //  useEffect(()=>{
   //    console.log(data);
   //  },[data])
  return (
    <div className='login-popup'>
       <form action="" onSubmit={onLogin} className="login-popup-container">
          <div className="login-popup-title">
             <h2>{currState}</h2>
             <button type='submit' onClick={()=>setShowLogin(false)}  > close</button>
          </div>
          <div className="login-popup-inputs">
            {currState==="Login"?<></>:<input  onChange={onChangeHandler} name="name" value={data.name} type="text" placeholder='Your name' required/>}
               
               <input onChange={onChangeHandler} name='email' value={data.email} type="text" placeholder='Your Email' required/>
               <input  onChange={onChangeHandler} name='password' value={data.password} type="password" placeholder='Password' required/>
          </div>
          <button type='submit' >{currState==="Sign Up"?"Create Account":"Login"}</button>
         <div className="login-popup-condition">
            <input type="checkbox" required />
            <p> By continuing , i agree to the terms of use & privacy policy</p>
         </div>
         {currState==="Login"
         ? <p>Create New ACcount? <span  onClick={()=>setCurrState("Sign Up")}>Click here</span></p>
        :<p>Already hava an account? <span onClick={()=>setCurrState("Login")}>Login here</span></p>}
        
         
       </form>
    </div>
  )
}

export default LoginPopup