const express = require('express');
const app = express();

app.use("/",(req,res)=>{
    res.send('Hello World from server main page');
})

app.use("/test",(req,res)=>{
    res.send('test page');
})

app.use("/hello",(req,res)=>{
    res.send('hello page');
})

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});