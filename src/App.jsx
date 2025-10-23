import React, { useEffect, useState } from 'react';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState('');
  const [editId, setEditId] = useState(null); // ✅ Added

  useEffect(() => {
    const savedTasks = JSON.parse(localStorage.getItem('tasks'));
    if (savedTasks) {
      setTasks(savedTasks);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks)); // ✅ fixed key name
  }, [tasks]);

  const handleAddOrUpdateTask = () => {
    if (input.trim() === '') return;

    if (editId) {
      const updatedTasks = tasks.map((task) =>
        task.id === editId ? { ...task, text: input } : task
      );
      setTasks(updatedTasks);
      setEditId(null);
    } else {
      const newTask = {
        id: Date.now(),
        text: input,
        completed: false,
      };
      setTasks([newTask, ...tasks]);
    }
    setInput('');
  };

  const handleDeleteTask = (id) => {
    const remaining = tasks.filter((task) => task.id !== id);
    setTasks(remaining);
  };

  const toggleCompleted = (id) => {
    const updatedTasks = tasks.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task
    );
    setTasks(updatedTasks);
  };

  const handleEditTask = (task) => {
    setInput(task.text);
    setEditId(task.id);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-200 flex flex-col items-center py-10 px-4">
      <h1 className="text-4xl font-bold text-blue-700 mb-8">📝 My ToDo List</h1>

      {/* Input Section */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter a new task..."
          className="px-4 py-2 w-72 sm:w-96 rounded-xl border border-gray-300 shadow-sm focus:ring-2 focus:ring-blue-400 focus:outline-none"
        />
        <button
          onClick={handleAddOrUpdateTask}
          className="bg-blue-600 text-white px-6 py-2 rounded-xl hover:bg-blue-700 transition"
        >
          {editId ? 'Update' : 'Add'}
        </button>
      </div>

      {/* Task List */}
      <ul className="w-full max-w-md">
        {tasks.map((task) => (
          <li
            key={task.id}
            className="flex justify-between items-center bg-white rounded-xl shadow-md px-4 py-3 mb-3"
          >
            <div className="flex items-center gap-3 flex-1">
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => toggleCompleted(task.id)}
                className="w-5 h-5 cursor-pointer accent-blue-600"
              />
              <span
                className={`text-lg break-all ${
                  task.completed ? 'line-through text-gray-500' : 'text-gray-800'
                }`}
              >
                {task.text}
              </span>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => handleEditTask(task)}
                className="bg-yellow-400 text-white px-3 py-1 rounded-lg hover:bg-yellow-500 transition"
              >
                Edit
              </button>
              <button
                onClick={() => handleDeleteTask(task.id)}
                className="bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600 transition"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>

      {/* Clear All Button */}
      {tasks.length > 0 && (
        <button
          onClick={() => setTasks([])}
          className="mt-4 bg-gray-600 text-white px-5 py-2 rounded-lg hover:bg-gray-700 transition"
        >
          Clear All Tasks
        </button>
      )}
    </div>
  );
}

export default App;
