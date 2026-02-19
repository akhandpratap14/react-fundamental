/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react"
import TaskCard from "./TaskCard";

type taskType = {
  status: "todo" | "inProgress" | "completed"
  task: string;
}

type actionType = "todo" | "inProgress" | "completed" | "delete"

function App() {

  const [inputTask, setInputTask] = useState<string>("");
  const [idleTaskList, setIdleTaskList] = useState<taskType[]>([]);
  const [inProgressTaskList, setInProgressTaskList] = useState<taskType[]>([]);
  const [completedTaskList, setCompletedTaskList] = useState<taskType[]>([]);

  function handleAddTask(e: any){
      if(inputTask.trim()){
        const obj: taskType = {
          status: "todo",
          task: inputTask.trim()
        }
        setIdleTaskList((p) => [...p, obj])
        setInputTask("")
      }
  }

  function handleOnEnterAddTask(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") {
      if (inputTask.trim()) {
          const obj: taskType = {
            status: "todo",
            task: inputTask.trim()
          }
        setIdleTaskList((p) => [...p, obj])
        setInputTask("");
      }
    }
  }

  function moveTaskOperation(index: number, task: taskType, action: actionType) {
    if (action === "delete") {
      deleteTask(index, task);
      return;
    }

    const updatedTask = { ...task, status: action as taskType["status"] };

    switch (task.status) {
      case "todo":
        setIdleTaskList((prev) => prev.filter((_, i) => i !== index));
        break;
      case "inProgress":
        setInProgressTaskList((prev) => prev.filter((_, i) => i !== index));
        break;
      case "completed":
        setCompletedTaskList((prev) => prev.filter((_, i) => i !== index));
        break;
    }

    switch (action) {
      case "todo":
        setIdleTaskList((prev) => [...prev, updatedTask]);
        break;
      case "inProgress":
        setInProgressTaskList((prev) => [...prev, updatedTask]);
        break;
      case "completed":
        setCompletedTaskList((prev) => [...prev, updatedTask]);
        break;
    }
  }

    function deleteTask(index: number, task: taskType){
      switch (task.status) {
        case 'todo':
          setIdleTaskList((prev) => prev.filter((_, i) => i !== index));
          break;
        case 'inProgress':
          setInProgressTaskList((prev) => prev.filter((_, i) => i !== index));
          break;
        case 'completed':
          setCompletedTaskList((prev) => prev.filter((_, i) => i !== index));
          break;
      }
    }

  return (
    <div className="bg-black h-screen w-full flex flex-row items-center justify-center">

      <div className="p-4 border-white border-2 rounded-4xl">

        <div className="gap-x-10 flex flex-row">

          <input 
            type="text"  
            value={inputTask}
            onChange={(e) => setInputTask(e.target.value)}
            className="border-2 border-white rounded-md p-2 text-white placeholder:text-slate-300"
            placeholder="Enter the task"
            onKeyDown={handleOnEnterAddTask}
          />

          <button onClick={handleAddTask} className="border-2 border-white text-white p-2 rounded-md cursor-pointer">
              Submit
          </button>

        </div>

        <div className="flex flex-row justify-between items-center gap-x-5">

        <div className="min-w-80">
          <div className="text-white mt-5 flex p-3 flex-row items-center justify-center border-2 border-b-0 border-white rounded-t-2xl">
            TO DO
          </div>
          <div className="border-2 min-h-80 border-white rounded-b-2xl overflow-hidden">
            {idleTaskList.length > 0 ?
              idleTaskList.map((task, i) => (
                <TaskCard
                  key={i}
                  task={task}
                  index={i}
                  onDelete={() => deleteTask(i, task)}
                  onMove={(action) => moveTaskOperation(i, task, action)}
                />
              )) : <div className="min-h-80 flex flex-col items-center justify-center text-white">Empty</div>}
              </div>
            </div>

        <div className="min-w-80">
          <div className="text-white mt-5 flex p-3 flex-row items-center justify-center border-2 border-b-0 border-white rounded-t-2xl">
            In Progress
          </div>
          <div className="border-2 min-h-80 border-white rounded-b-2xl overflow-hidden">
            {inProgressTaskList.length > 0 ?
              inProgressTaskList.map((task, i) => (
                <TaskCard
                  key={i}
                  task={task}
                  index={i}
                  onDelete={() => deleteTask(i, task)}
                  onMove={(action) => moveTaskOperation(i, task, action)}
                />
              )) : <div className="min-h-80 flex flex-col items-center justify-center text-white">Empty</div>}
              </div>
            </div>

        <div className="min-w-80">
          <div className="text-white mt-5 flex p-3 flex-row items-center justify-center border-2 border-b-0 border-white rounded-t-2xl">
            Done
          </div>
          <div className="border-2 min-h-80 border-white rounded-b-2xl overflow-hidden">
            {completedTaskList.length > 0 ?
              completedTaskList.map((task, i) => (
                <TaskCard
                  key={i}
                  task={task}
                  index={i}
                  onDelete={() => deleteTask(i, task)}
                  onMove={(action) => moveTaskOperation(i, task, action)}
                />
              )) : <div className="min-h-80 flex flex-col items-center justify-center text-white">Empty</div>}
              </div>
            </div>
           
        </div>
      </div>

    </div>
  )
}

export default App

