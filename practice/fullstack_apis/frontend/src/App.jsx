// import {useState,useEffect} from "react"

// function User() {

// const [users,setusers] = useState([]);

// const userfetch = async () => {
//   try {
//     const res =  await fetch("url");
//     const data = await res.json();
//     setusers(data);
//   } catch (error) {
//     console.log("error which is facing",error)
//   }
// };

// useEffect(() => {
//   userfetch();
// },[]);
   

// return(
//   <>
//   <h1>User list</h1>

//   {users.map((user) => 
//   <div key={user.id}>
//     <p>id: {user.id}</p>
//     <p>name: {user.name}</p>
//   </div>
//   )}
//   </>
// )
// }

// export default User() 


// import { useState,useEffect } from "react";


// function user() {

//    const [user,setuser] = useState([]);
//    const userfetch = async () => {
//    try{
//      const res = await fetch("url");
//      const data = await res.data();
//      setuser(data);
//      console.log(data);
//   }catch(error){
//      console.log("This is the error which you are getting",error);
//   }
// }

// useEffect(() => {
//   userfetch();
// },[])

// return ( 
//   <>
//   {
//     user.map((user) => {
//       <li key={user.id}>
//       <p>  id: {user.id} </p>
//       <p>  name: {user.name} </p>
//       </li>
//     })
//   }
//   </>
// )
// }

// export default user

import React ,{useContext,useEffect,useReducer,useState} from "react";
import { ThemeContext } from "./context/ThemeContext";

function Theme(){
  const {theme,toggleTheme} = useContext(ThemeContext);
  useEffect(() => {
    localStorage.setItem("theme",theme)
  },[theme])

  return(
    <>
    <div style={{background: theme === 'light' ? '#ffffff':'#000000',
                color:theme === 'light' ? '#000000':'#ffffff',
                height:"100vh",
                padding:"10px"}}>
      <button onClick={toggleTheme}>Theme</button>
      <p>ham to chale jate bhagwan jaha bulate gao gao jakar gita ke geet gate</p>
    </div>
    </>
  )
}

export default Theme



