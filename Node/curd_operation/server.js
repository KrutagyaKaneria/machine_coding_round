const express = require("express");
const app = express();

app.use(express.json());

const PORT = 3000;

let users = [
    {id:1,name:"Rahul",email:"rahul@gmail.com"},
    {id:2,name:"Amit",email:"amit@gmail.com"}
]

app.post("/users",(req,res) => {
    const {name,email} = req.body;

    if(!name || !email){
        return res.status(400).json({message:"Name and eamil required"});
    }

    const newUser = {
        id: users.length + 1;
        name,
        email
    };

    users.push(newUser);
    res.status(201).json(newUser);
});

app.get("/users", (req,res) => {
    res.json(users);
});

app.get("/users/:id",(req,res) => {
    const userId = Number(req.params.id);

    const user = users.find(u => u.id === userId);

    if(!user) {
        return res.status(404).json({message:"user not found"});
    }

    res.json(user);
});

app.put("/users/:id",(req,res) => {
    const userId = Number(req.params.id);
    const {name,email} = req.body;

    const user = users.find(u=> u.id === id);

    if(!user){
        user.name = name;
    }
    if(email){
        user.email = email;
    }

    res.json(user);
})

app.delete("/users/:id",(req,res) => {
    const id = parseInt(req.params.id);

    const index = users.findIndex(u=> u.id === id);

    if(index === -1){
        return res.status(404).json({message:"User not found"});
    }
    users.splice(index,1);
    res.json({message: "User deleted successfully"});
})

app.listen(PORT,() => {
    console.log(`SERVER RUNNING ON PORT ${PORT}`);
});

