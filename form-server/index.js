const express=require('express');
const app=express();
const port=3000;
const cors=require('cors')
app.use(cors())
app.use(express.json())
const form=[
    {
        id:1,
        name:"Gaurav Sen gupto",
        email:"gauravsengupto@gmail.com",
        password:"gauravgaurav"
    },
     {
        id:2,
        name:"Sudipto sen gupto",
        email:"sudipto@gmail.com",
        password:"sudiptosudipto"
     }
]

app.get('/',(req,res)=>{
    res.send("hellow senorita what is your name .How  many times you will exposed in hotel")
})
app.get('/user',(req,res)=>{
    res.send(form)
})
 
app.post('/user',(req,res)=>{
    console.log("data send",req.body);
    const newUser=req.body;
    newUser.id=form.length+1;
    form.push(newUser);
    res.send(form)
})

app.listen(port,()=>{
    console.log("port moves to ",port);
})