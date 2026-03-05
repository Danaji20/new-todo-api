require ('dotenv').config();

const express = require('express');
const cors = require('cors'); //middleware

const app = express();
app.use (express.json()); // for data in/out
app.use(cors());

let todos = [
  { id: 1, task: 'Finish week 4 Learn Node.js' , completed: false},
  { id: 2, task: 'Deploy API Build CRUD API' , completed: true},
];


// adding a route - Get All
app.get('/todos', (req, res) => res.status(200).json(todos));  // Send an array as JSON


// To DO - Post New
app.post ('/todos', (req, res) => { // validate: if (!req.body.task) returns res.status (400).json({error: "Task needed!"});
    const newTodo = {id: todos.length + 1, task: req.body.task, completed: false }; // Auto.ID
    todos.push(newTodo);
    res.status(201).json(newTodo); // Echo back
});


//Get One
app.get('/todos/:id', (req, res)=> {
    const id = parseInt(req.params.id);
    const todo = todo.find((t)=> t.id === id);
    if (!todo) return res.status(404).json({error: 'Not found'});
    res.status(200).json(todo);
});

//PATCH update
app.patch('/todos/:id', (req, res)=> {
    const id = parseInt(req.params.id);
    const todo = todo.find((t) => t.id === id);
    if (!todo) return res.status(404).json({error: 'Not found'});
    Object.assign(todo, req.body);
    res.status(200).json(todo);
})


// DELETE
app.delete('/todos/:id', (req, res)=> {
    const id = parseInt(req.params.id);
    const lenBefore = todos.length;
    todos = todos.filter((t) => t.id !== id);
    if (todos.length === lenBefore)
        return res.status(404).json({error: 'Not found'});
    res.status(204).json(todo);
})

const PORT = process.env.PORT;

app.listen(PORT, ()=>{
    console.log(`API is live on ${PORT}`);
});

