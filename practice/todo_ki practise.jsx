import { useState,useEffect, use } from "react";

function todolist() {

    const [todos,settodos] = useState([]);
    const [input,setinput] = useState("");

    useEffect(() => {
        const savedata = JSON.parse(localStorage.getItem("todos"));
        if(savedata){
            settodos(savedata);
        }
    },[]);

    useEffect(() => {
        localStorage.setItem('todos',JSON.stringify(todos))
    },[todos]);

    const additem = () => {
        if(!input.trim())return;

        const newdata = {
            id: Date.now,
            text:input,
            completed: false
        }
        settodos([...todos,newdata]);
        setinput("");
    }

    const deleteitem = () => {
        settodos(todos.filter((todo) => todo.id !== id));
    }

    const getitem = () => {
        settodos(
            todos.map((todo) => todo.id === id ? {...todo,completed: !todo.completed} : todo)
        );
    }


    return(
        <>
        <h1>here is my todolist</h1>

    <input 
    type="text"
    placeholder="enter you item"
    value={input}
    onChange={(e) => setinput(e.target.value)} 
    />    

    <button onClick={additem}> ADD </button>

    <ul>
        {todos.map((todo) => {
            <li key={todo.id}>
                <span onClick={() => getitem(todo.id)}>
                    {todo.text}
                </span>
                <button onClick={deleteitem}> DELETE</button>
            </li>
        })}

    </ul>
    </>
    )
}