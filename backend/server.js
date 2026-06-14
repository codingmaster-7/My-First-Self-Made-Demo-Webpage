import 'dotenv/config';
import express from 'express';
import cors from 'cors';

const app=express();
app.use(cors());
const jokes=[
  {
    "id": 1,
    "type": "programming",
    "joke": "Why do programmers prefer dark mode? Because light attracts bugs."
  },
  {
    "id": 2,
    "type": "programming",
    "joke": "There are only 10 kinds of people in the world: those who understand binary and those who don't."
  },
  {
    "id": 3,
    "type": "general",
    "joke": "Why don't scientists trust atoms? Because they make up everything."
  },
  {
    "id": 4,
    "type": "general",
    "joke": "Why did the scarecrow win an award? Because he was outstanding in his field."
  },
  {
    "id": 5,
    "type": "general",
    "joke": "What do you call fake spaghetti? An impasta."
  },
  {
    "id": 6,
    "type": "programming",
    "joke": "A SQL query walks into a bar, walks up to two tables and asks: 'Can I join you?'"
  },
  {
    "id": 7,
    "type": "general",
    "joke": "Why did the bicycle fall over? Because it was two-tired."
  },
  {
    "id": 8,
    "type": "programming",
    "joke": "Debugging: Being the detective in a crime movie where you are also the murderer."
  },
  {
    "id": 9,
    "type": "general",
    "joke": "What did one wall say to the other wall? I'll meet you at the corner."
  },
  {
    "id": 10,
    "type": "general",
    "joke": "Why can't skeletons fight each other? They don't have the guts."
  }
];
app.get('/',(req,res)=>{
    res.send("Welcome To My First WebSite");
})

app.get('/api/jokes',(req,res)=>{
    res.json(jokes);
})

const port=process.env.PORT;

app.listen(port,()=>{
    console.log(`Server is running at port ${port}`);
})