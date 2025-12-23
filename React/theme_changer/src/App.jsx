import { useEffect } from "react";
import { useState } from "react";

function themekaro(){

const [theme,settheme] = useState("light");

useEffect(() => {
  const savetheme = localStorage.getItem("theme");
  if(savetheme){
    settheme(savetheme);
  }
},[]);

useEffect(() => {
  document.body.className = theme
  localStorage.setItem("theme",theme);
},[theme]);

const toggleTheme = () => {
  settheme(theme === "light" ? "dark" : "light");
};

return(
  <>
  <div style={{padding:"40px" , textAlign:"center"}}>
    <h2>Theme Toggle</h2>
    <button onClick={toggleTheme}>
      Switch to {theme === "light" ? "Dark" : "Light"} Mode
    </button>
  </div>
  </>
)
}

export default themekaro