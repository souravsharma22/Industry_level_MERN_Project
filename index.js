import express from 'express';
import router from './routes/users.js';
import  connectMongoDB  from './connetion.js';
import { logReqRes } from './middlewares/logs.js';

const app =  express();

connectMongoDB('mongodb://127.0.0.1:27017/Employee').then(()=>
    console.log("Mongodb Connected successfully"));

app.use(express.urlencoded({extended : true}))

app.use(logReqRes('logs.txt'));


//Routes and APIs

app.get("/", (req, res)=>{
    res.send("Welcome!\nYou can go to\n /users\n/users/id");
})

app.use('/users', router);


app.listen(3000, ()=>{
    console.log("Server running on the port 3000");
})