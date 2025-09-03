import { useState } from "react";
import styles from "./form.module.css";
export default function Form({todos, setTodos}){
  //  const [todo, setTodo] = useState("");
//we saved at first the todo as a string because we only wanted the name of the item but 
//now we would want to save it as an object to also save †he status

    const [todo, setTodo] = useState({name:"", done:false});
    function handleSubmit(e){
        e.preventDefault();
        setTodos([...todos, todo]);
        setTodo({name:"", done:false});
    }
      
    //in the handlesubmit function, we will use the todos array to save all the todo items the user adds in the input field
    //we will use the spread operator to make that we have the previous todos as well
    //to clear the input field after the user clicks on add --> by setTodo("")
    return (
    <form className={styles.todoform} onSubmit={handleSubmit}>
        <div className={styles.inputContainer}> 
            <input 
            className={styles.modernInput}
            onChange={(e)=> setTodo({name: e.target.value,done: false})} 
            type="text" 
            value={todo.name}
            placeholder="Enter todo item...">
            </input>
            <button className={styles.modernButton} type="submit">Add</button>
        </div>
       
    </form>  
    );
}