import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTodo } from "../features/todo/todoSlice";

export default function AddForm()
{


const [task,setTask]=useState("");
const  dispatch=useDispatch();


const submitHandler=(event)=>{
event.preventDefault();
console.log(task);
dispatch(addTodo(task));
setTask("");
}


 return (
  <form onSubmit={submitHandler} className="mb-4">
    <div className="input-group">
      <input
        type="text"
        className="form-control"
        placeholder="Enter a task..."
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />
      <button className="btn btn-primary">Add Task</button>
    </div>
  </form>
);

}