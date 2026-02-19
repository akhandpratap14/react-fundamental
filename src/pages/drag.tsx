import React, { useState } from "react";

type taskType = {
  task: string;
  status: 'todo' | 'inprogress' | 'done'
  id: string;
}

function DragAndDrop(){

  const [task, setTask] = useState<taskType[]>([]);
  const [inputTask, setInputTask] = useState<string>("");

  function handlAddTask(){
    if(inputTask.trim()){
      const obj: taskType = {
        task: inputTask.trim(),
        id: crypto.randomUUID(),
        status: "todo"
      }
      setTask((prev) => [...prev, obj])
    }
  }

  function startDrag(e: React.DragEvent, index: string){
    e.dataTransfer.setData('taskId', index)
  }

  function dragOver(e: React.DragEvent){
    e.preventDefault();
  }

  function dragDrop(e: React.DragEvent, newStatus: taskType["status"]){
    const taskId = e.dataTransfer.getData('taskId')
    setTask((p) => p.map((t) => t.id === taskId ? {...t, status: newStatus} : t))
  }

  const todo = task.filter((t) => t.status === 'todo')
  const inProgress = task.filter((t) => t.status === 'inprogress')
  const done = task.filter((t) => t.status === 'done')

  return (
    <div className="bg-black h-screen w-screen p-5">

      <div className="flex flex-row  gap-5">
        <input 
          placeholder="add task" 
          onKeyDown={(e) => e.key === 'Enter' && handlAddTask()}
          type='text' onChange={(e) => setInputTask(e.target.value)} 
          className="h-10 w-56 border-[1px] text-white outline-none border-white px-2 placeholder:text-slate-400 placeholder:font-light"/>

        <button onClick={handlAddTask} className="px-2 h-10 border-[1px] border-white text-white">+ Add</button>
      </div>

      <div className="flex mt-5 flex-row items-center gap-x-10">

        <div 
          onDragOver={dragOver}
          onDrop={(e) => dragDrop(e, 'todo')}
          className="w-80 border-[1px] border-white items-center flex h-[700px] flex-col">
          <h2 className="text-white p-5 border-b-2 flex flex-row justify-center border-white w-full">TODO</h2>
          <div className="flex flex-col gap-y-4 mt-2 p-2 w-full h-full">
            {todo.map((t: taskType, index: number) => (
              <div draggable onDragStart={(e) => startDrag(e, t.id)} className="flex flex-row cursor-grab active:cursor-grabbing" key={index}>
                <div className="text-white border-[1px] border-white border-r-0 rounded-l-full h-14 w-12 flex flex-row items-center justify-center p-2">{index+1}</div>
                <div className="text-white p-2 h-14 flex flex-row items-center justify-start w-full border-[1px] border-white">{t.task}</div>
              </div>
            ))}
          </div>
        </div>

        <div 
          onDragOver={dragOver}
          onDrop={(e) => dragDrop(e, 'inprogress')}
          className="w-80 border-[1px] border-white items-center flex h-[700px] flex-col">
          <h2 className="text-white p-5 border-b-2 flex flex-row justify-center border-white w-full">In Progress</h2>
          <div className="flex flex-col w-full h-full p-3">
            {inProgress.map((t: taskType, index: number) => (
              <div draggable onDragStart={(e) => startDrag(e, t.id)} className="flex flex-row cursor-grab active:cursor-grabbing" key={index}>
                <div className="text-white border-[1px] border-white border-r-0 rounded-l-full h-14 w-12 flex flex-row items-center justify-center p-2">{index+1}</div>
                <div className="text-white p-2 h-14 flex flex-row items-center justify-start w-full border-[1px] border-white">{t.task}</div>
              </div>
            ))}
          </div>
        </div>

        <div 
          onDragOver={dragOver}
          onDrop={(e) => dragDrop(e, 'done')}
          className="w-80 border-[1px] border-white items-center flex h-[700px] flex-col">
          <h2 className="text-white p-5 border-b-2 flex flex-row justify-center border-white w-full">Done</h2>
          <div className="flex flex-col w-full h-full p-3">
            {done.map((t: taskType, index: number) => (
              <div draggable onDragStart={(e) => startDrag(e, t.id)} className="flex flex-row cursor-grab active:cursor-grabbing" key={index}>
                <div className="text-white border-[1px] border-white border-r-0 rounded-l-full h-14 w-12 flex flex-row items-center justify-center p-2">{index+1}</div>
                <div className="text-white p-2 h-14 flex flex-row items-center justify-start w-full border-[1px] border-white">{t.task}</div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  )
}

export default DragAndDrop;