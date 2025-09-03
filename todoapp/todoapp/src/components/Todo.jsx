import { useState } from "react"

import Form from "./Form";
import TodoList from "./TodoList";
import Footer from "./Footer";

export default function Todo(){
    const [todos,setTodos] = useState([]);
    //We want to share a list of "todos" between these 2 components
    //so we will put the state in this component (the parent component)
    //we will the pass the state that is used by both components as props

    //To know the number of completed tasks -> filter based on the done property
   const completedTodos = todos.filter((todo)=> todo.done).length
   const totalTodos = todos.length;
    return <div>
        
        <Form  todos={todos} setTodos={setTodos}/>
        <TodoList todos={todos} setTodos={setTodos}/>
        <Footer completedTodos={completedTodos} totalTodos={totalTodos}/>
    </div>
}