import {useState} from "react"

const data = ["item 1","item 2","item 3","item 4","item 5","item 6","item 7","item 8","item 9","item 10","item 11","item 12","item 13","item 14","item 15","item 16","item 17","item 18","item 19","item 20"];

const ITEMS_PER_PAGE = 5;

function pagination(){
    const[currentpage,setcurrentpage] = useState(1);

    const totalPages = Math.ceil(data.length / ITEMS_PER_PAGE);

    const  startIndex = (currentpage - 1) * ITEMS_PER_PAGE;

    const endIndex = startIndex + ITEMS_PER_PAGE;

    const currentItems = data.slice(startIndex,endIndex);

    return(
        <>
        <div style={{maxWidth:"400px",margin:"40px auto"}}>
            <h1>pagination implementation</h1>

            <ul>
                {currentItems.map((item,index) => (
                    <li key = {index}>{item}</li>
                ))}
            </ul>

            <div style={{display:"flex",justifyContent:"space-between"}}>
            <button onClick={() => setcurrentpage((p) => p-1)} disabled = {currentpage === 1}>
                Pervious
            </button>

            <span>
                page {currentpage} of {totalPages}
            </span>

            <button onClick={() => setcurrentpage((p) => p+1)} disabled = {currentpage === totalPages}>
                Next
            </button>
            </div>
        </div>
        </>
    )
}


import {useState,useEffect} from 'react'

const [todo,settodo] = useState([]);
const [input,setinput] = useState("");

useEffect(() => {
    const savedtodo = JSON.parse(localStorage.getItem('todo'));
    if(!savedtodo){
        settodo(savedtodo);
    }
},[]);

useEffect(() => {
    localStorage.setItem('todo',JSON.stringify(todo));
},[todo]);


const addtodo = () => {
    if(!input.trim())return;

    const newtodo = {
        id : Date.now(),
        text: input,
        completd : false
    }
    settodo([...todo,newtodo]);
    setinput("");
}

const deletetodo = () => {
    settodo.filter((todo) => todo.id !=id );
}

const gettodo = () => {
    settodo(
        todo.
    )
}