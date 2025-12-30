const express = require('express');
const bcrypt = require(bcrypt);
const app = express();
const PORT = 3000;

app.use(express.json());

let users = [{id:1,name:"krutagya"}];

app.get('/user',(req,res) => {
    if(!users){
        return res.status(400).send("user is not found")
    }
    res.status(201).send(users)
})

app.post('/user',async (req,res) => {
    const {id,name} = req.body
    if(!id && !name){
       return res.status(400).send("user is not found")
    }

    const hashpassword = await bcypt.hash(password,10);

    const user = {id,name, password:hashpassword};
    users.push(user);
    res.status(200).send("added sucessfully")
})

app.post('/login', async (req, res) => {
  const { name, password } = req.body;

  const user = users.find(u => u.name === name);

  if (!user) {
    return res.status(404).send("User not found");
  }

  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    return res.status(400).send("Invalid password");
  }

  res.send("Login successful");
});



app.put('/user/:id' , (req,res) => {
    const user = users.find(u => u.id === parseInt(req.params.id))
    if(!user){
        return  res.status(404).send("user not found")
    }
    user.name = req.body.name
    res.status(200).send("ys it is updated")
})

app.delete('/user/:id',(req,res) => {
    const id = parseInt(req.params.id)
    users = users.filter(u => u.id !== id);
    res.send(200).send("it is deleted")
})

app.listen(PORT,() => {
    console.log("server is running")
})