import styles from './todolist.module.css';
import TodoItem from "./TodoItem";
export default function TodoList({todos, setTodos }){
  
    //To display todo list:
    //we will use the map function so we can get each value in the list seperately

    //we want to sort the array to show completed tasks at the end 
    //we will use the slice method to create a copy of our array, we don't want to alter the original array
    //we want to cast boolean to number so we are able to sort
    const sortedTodos = todos.slice().sort((a,b) => Number(a.done) - Number(b.done) );
   return <div className={styles.list}>
       {sortedTodos.map(item =>(
         <TodoItem key={item.name} item={item} todos={todos} setTodos={setTodos} />
        ))}
        {/* //we are passing this item as a prop to the ToDoItem Component */}
    </div>
}