const express=require('express');
const app=express();
const cors=require('cors');
//const mysql=require('mysql2');
const bcrypt=require('bcryptjs');

app.use(express.json());
app.use(cors());

app.get('/',(req,res)=>{
    res.send('hello world');
});

app.listen(5000,()=>{
    console.log('server is running on port 5000');
}); 