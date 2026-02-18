import { useSelector } from "react-redux"
import AddForm from "./AddForm";
import { useDispatch } from "react-redux";
import { deleteTodo } from "../features/todo/todoSlice";




export default function Todo()
{
 const todos= useSelector((state)=>state.todo.todos);
 console.log(todos);

 const dispatch=useDispatch();




 const clickHandler=(id)=>{
console.log("delete",id);
dispatch(deleteTodo(id));
 }

 return (
  <div className="container mt-5">
    <div className="card shadow p-4">
      <AddForm />

      <h3 className="text-center mb-4">Todos List App</h3>

      <ul className="list-group">
        {todos.map((todo) => (
          <li
            key={todo.id}
            className="list-group-item d-flex justify-content-between align-items-center"
          >
            <span className={todo.isDone ? "text-decoration-line-through text-muted" : ""}>
              {todo.task}
            </span>

            <button
              className="btn btn-danger btn-sm"
              onClick={() => clickHandler(todo.id)}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  </div>
);

}