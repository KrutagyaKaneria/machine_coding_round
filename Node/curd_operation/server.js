import { useState,useEffect } from "react";

function Datafetch(){

    cosnt [user,setuser] = useState([]);

    const lelo = async () => {
        try{
        const res = await fetch("https://jsonplaceholder.typicode.com/todos")
        const data = await res.json();
        setuser(data); 
        console.log(data);
        }catch (error) {
            console.log("in this there is  a error" , error)
        }
    }
    useEffect(() => {
        lelo();
    },[])
    
    return(
        <>
        {users.map (u => (
            <li key={u.id}>{u.title}</li>
        ))}
        </>
    )
}

export default Datafetch