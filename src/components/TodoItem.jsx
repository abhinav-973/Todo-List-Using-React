import { useState } from "react";
import { useTodoContext } from "../context";

function TodoItem({ todo }) {
  const [isTodoEditable, setIsTodoEditable] = useState(false);
  const [todoMsg, setTodoMsg] = useState(todo.todo);

  const { updateTodo, toggleCompletion, deleteTodo } = useTodoContext();

  const editTodo = () => {
    updateTodo(todo.id, { ...todo, todo: todoMsg });
    setIsTodoEditable(false);
  };

  return (
    <div className="flex items-center justify-between bg-white/10 px-3 py-2 rounded-lg">
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => toggleCompletion(todo.id)}
      />

      <input
        className={`bg-transparent outline-none flex-1 mx-2 ${
          todo.completed ? "line-through text-gray-400" : ""
        }`}
        value={todoMsg}
        readOnly={!isTodoEditable}
        onChange={(e) => setTodoMsg(e.target.value)}
      />

      {isTodoEditable ? (
        <button onClick={editTodo} className="text-green-400">
          Save
        </button>
      ) : (
        <button onClick={() => setIsTodoEditable(true)} className="text-blue-400">
          Edit
        </button>
      )}

      <button
        onClick={() => deleteTodo(todo.id)}
        className="text-red-400 ml-2"
      >
        ❌
      </button>
    </div>
  );
}

export default TodoItem;
