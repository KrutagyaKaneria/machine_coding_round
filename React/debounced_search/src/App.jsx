import { useEffect,useState } from "react";

function DebouncedSearch() {
  const [query,setquery] = useState("");
  const [result,setresult] = useState([]);
  const [loading,setloading] = useState(false);

  useEffect(() => {
    if(!query){
      setresult([]);
      return;
    }
    setloading(true);

    const  timer = setTimeout(() => {
      fetch(`https://jsonplaceholder.typicode.com/users?name_like=${query}`)
      .then((res) => res.json())
      .then((data) => {
        setresult(data);
        setloading(false);
      })
      .catch(() => setloading(false));
    },500);

    return () => {
      clearTimeout(timer);
    };
  },[query]);


  return (
    <>
     <div style={{ maxWidth:"400px",margin:"40px auto"}}>
      <h2>Debounced Search</h2>

      <input 
      type="text"
      placeholder="search users..."
      value={query}
      onChange={(e) => setquery(e.target.value)} 
      />

      {loading && <p>Loading...</p>}

      <ul>
        {result.map((user) => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>
    </div>
    </>
  );
}

export default DebouncedSearch;