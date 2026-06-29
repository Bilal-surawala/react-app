import type { Dispatch } from "react";
import type { Task, TaskAction } from "./TasksProvider";
import React from "react";

interface TaskContextType {
  tasks: Task[];
  dispatch: Dispatch<TaskAction>;
}

const TasksContext = React.createContext<TaskContextType>(
  {} as TaskContextType,
);

export default TasksContext;
