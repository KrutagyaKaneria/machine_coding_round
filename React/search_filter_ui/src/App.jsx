import {useState} from 'react'

const users = [
  "krutagya",
  "amit",
  "rohit",
  "anjali",
  "rahul",
  "jenil bhai op in the chat"
];

function SearchFilter() {
  const [searchterm,setsearchterm] = useState("");

  const filterd = users.filter((user) => 
    user.toLowerCase().includes(searchterm.toLowerCase())
  );

  return(
    <>
    <h1>search users</h1>
    <input 
    type="text"
    placeholder='search'
    value={searchterm}
    onChange={(e) => setsearchterm(C)}
    style={{width: "100%", padding:"8px"}} />

    <ul>
      {filterd.length > 0 ? (
        filterd.map((user,index) => (
          <li key={index}>{user}</li>
        ))
      ): (
        <li>No result found</li>
      )}
    </ul>
   </>
  )
}

export default SearchFilter;
