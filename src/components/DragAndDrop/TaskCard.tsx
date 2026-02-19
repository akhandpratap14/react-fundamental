type taskType = {
  status: "todo" | "inProgress" | "completed"
  task: string;
}

type actionType = "todo" | "inProgress" | "completed" | "delete"

function TaskCard({
  task,
  index,
  onDelete,
  onMove,
}: {
  task: taskType;
  index: number;
  onDelete: () => void;
  onMove: (action: actionType) => void;
}) {
  return (
    <div className="flex flex-row items-center border-dotted border-b border-slate-300 last:border-b-0">
      <div className="text-white border-r border-slate-300 flex items-center justify-center w-12">
        {index + 1}
      </div>
      <div className="flex-1 flex items-center justify-start p-5 text-white">
        {task.task}
      </div>
      <div className="flex flex-wrap justify-end gap-2 m-2">
        <div
          onClick={onDelete}
          className="text-white text-xs cursor-pointer border-2 p-1 border-white text-center"
        >
          Delete
        </div>
        {task.status !== "completed" && (
          <div
            onClick={() => onMove("completed")}
            className="text-white text-xs cursor-pointer border-2 p-1 border-white text-center"
          >
            Done
          </div>
        )}
        {task.status !== "inProgress" && (
          <div
            onClick={() => onMove("inProgress")}
            className="text-white text-xs cursor-pointer border-2 p-1 border-white text-center"
          >
            In Progress
          </div>
        )}
        {task.status !== "todo" && (
          <div
            onClick={() => onMove("todo")}
            className="text-white text-xs cursor-pointer border-2 p-1 border-white text-center"
          >
            ToDo
          </div>
        )}
      </div>
    </div>
  );
}


export default TaskCard;