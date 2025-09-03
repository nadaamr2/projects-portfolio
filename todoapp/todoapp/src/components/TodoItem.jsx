import styles from "./todoitem.module.css"
export default function TodoItem({item, todos, setTodos}){
    function handleDelete(item){
       console.log("Delete Button Clicked", item);
       setTodos(todos.filter((todo) => todo !== item));
   
    }
    //we are looping through all the todos, then we get the callback function where if the todo is equal to the item then it will be removed


    //when we use a callback function we mean "Don't call handleDelete(item) right now — wait until the button is clicked, then call it with that item."
    //we need to filter out the item I clicked on
    //to delete the item , we would need to access the todos list
    //we will pass it from TodoList component
   function handleClick(name){
    
   const newArray= todos.map(
      (todo) => todo.name === name? {...todo, done:!todo.done}: todo)
      setTodos(newArray);
      console.log(todos);
   }
   const className = item.done ? styles.completed : "";
   //handleClick is also used as a callback function so its not called immediately
   return <div className={styles.item}> 
              <div className={styles.itemName}>
               <span className= {className} onClick={() => handleClick(item.name)}> 
               {item.name}
               </span>
           
              <span>
                <button onClick={()=> handleDelete(item)} className={styles.deleteButton}>x</button>
              </span>
              </div>
             
              <hr className={styles.line}/>
           </div>
}