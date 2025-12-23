const express = require("express");

const app = express();
app.use(express.json());

PORT = 3000;

const validateNumbers = (a,b) => {
    if(typeof a != "number" || typeof b !== "number"){
        return false;
    }
    return true;
};

app.post('/add',(req,res) => {
    const {a,b} = req.body;
    if(!validateNumbers(a,b)){
        return res.status(400).json({error: " invalid numbers"});
    }
    res.json({result : a+b});
})

app.post('/subtract',(req,res) => {
    const {a,b} = req.body;

    if(!validateNumbers(a,b)) {
        return res.status(400).json({error:"invalid numbers"});
    }
    res.json({result : a-b});
});

app.post("/multiply",(req,res) => {
    const  {a,b} = req.body;

    if(!validateNumbers(a,b)) {
        return res.status(400).json({error: "invalid numbers"})
    }
    res.json({result : a*b});
})

app.post("/devide",(req,res) => {
    const {a,b} = req.body;

    if(!validateNumbers(a,b)) {
        returnreq.status(400).json({error : "galat hai"});
    }
    res.json({result: a/b});
})

app.listen(PORT ,() => {
    console.log("server is on go ")
});