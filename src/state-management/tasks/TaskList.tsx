import { useContext } from "react";
import TasksContext from "./tasksContext";

const TaskList = () => {
  const { tasks, dispatch } = useContext(TasksContext);

  const handleClick = () => {
    dispatch({
      type: "ADD",
      task: { id: Date.now(), title: "Task " + Date.now() },
    });
  };

  return (
    <>
      <button onClick={handleClick} className="btn btn-primary my-3">
        Add Task
      </button>
      <ul className="list-group">
        {tasks.map((task) => (
          <li
            key={task.id}
            className="list-group-item d-flex justify-content-between align-items-center"
          >
            <span className="flex-grow-1">{task.title}</span>
            <button
              onClick={() => dispatch({ type: "DELETE", taskId: task.id })}
              className="btn btn-outline-danger"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </>
  );
};

export default TaskList;
