import {useState,useEffect} from 'react';

function TodoApp(){
  const [todos,settodos] = useState([]);
  const [input,setinput] = useState("");

  useEffect(() => {
    const storedtodo = JSON.parse(localStorage.getItem("todos"));
    if(storedtodo){
      settodos(storedtodo);
    }
  },[]);

  useEffect(() => {
    localStorage.setItem('todos',JSON.stringify(todos));
  },[todos]);

const addtodo = () => {
    if(!input.trim()){
      return
    }
    const newtodo = {
      id: Date.now(),
      text: input,
      completed: false,
  }

  settodos([...todos,newtodo]);
  setinput("");
}

  const deletetodo = (id) => {
    settodos(todos.filter((todo) => todo.id !== id));
  } 

  const getdata = (id) => {
    settodos(
      todos.map((todo) => 
        todo.id === id
        ?{...todo, completed: !todo.completed } : todo
      )
    );
  };

  return(
       <>
       <h1>Todo List</h1>

       <input 
       type="text"
       value={input} 
       placeholder='Enter todo work'
       onChange={(e) => setinput(e.target.value)}/>
      <button onClick={addtodo}>ADD</button>

      <ul>
        {todos.map((todo) => (
          <li key={todo.id}  style={{
              listStyle: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginTop: "10px",
              padding: "10px",
              borderRadius: "5px",
              backgroundColor: todo.completed
                ? "#d4edda"
                : "#f8d7da",
            }}>
              <div style={{ display: "flex", alignItems: "center" }}>
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => getdata(todo.id)}
              />
            <span onClick={() => getdata(todo.id)} 
                style={{
                  marginLeft: "10px",
                  textDecoration: todo.completed
                    ? "line-through"
                    : "none",
                  fontWeight: "500",
                }}
              > 
              {todo.text}
            </span>
            </div>
            <button onClick={() => deletetodo(todo.id)}> wrong ❌</button>
          </li>
        )
        
        )
        
        }
      </ul>
      </>
   )
}

export default TodoApp;
