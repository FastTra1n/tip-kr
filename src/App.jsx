import React, { useState } from 'react';
import './App.css';

const weekday = [
  { id: 1, name: 'Понедельник', tasks: [] },
  { id: 2, name: 'Вторник', tasks: [] },
  { id: 3, name: 'Среда', tasks: [] },
  { id: 4, name: 'Четверг', tasks: [] },
  { id: 5, name: 'Пятница', tasks: [] },
  { id: 6, name: 'Суббота', tasks: [] },
  { id: 7, name: 'Воскресенье', tasks: [] },
];

function App() {
  const [days, setDays] = useState(weekday);
  const [newTask, setNewTask] = useState('');
  const [selectedDay, setSelectedDay] = useState(1);

  const addTask = () => {
    if (newTask.trim() === '') return;

    const updatedDays = days.map(day => {
      if (day.id === selectedDay) {
        return {
          ...day,
          tasks: [...day.tasks, { id: Date.now(), text: newTask }]
        };
      }
      return day;
    });

    setDays(updatedDays);
    setNewTask('');
  };

  const deleteTask = (dayId, taskId) => {
    const updatedDays = days.map(day => {
      if (day.id === dayId) {
        return {
          ...day,
          tasks: day.tasks.filter(task => task.id !== taskId)
        };
      }
      return day;
    });

    setDays(updatedDays);
  };

  return (
    <div className="app">
      <h1>Таблица дел на неделю</h1>
      
      <div className="add-task">
        <select 
          value={selectedDay} 
          onChange={(e) => setSelectedDay(Number(e.target.value))}
        >
          {days.map(day => (
            <option key={day.id} value={day.id}>{day.name}</option>
          ))}
        </select>
        
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Введите новую задачу"
          onKeyPress={(e) => e.key === 'Enter' && addTask()}
        />
        
        <button onClick={addTask}>Добавить</button>
      </div>

      <div className="week-table">
        {days.map(day => (
          <div key={day.id} className="day-column">
            <h3>{day.name}</h3>
            <ul>
              {day.tasks.map(task => (
                <li key={task.id}>
                  {task.text}
                  <button 
                    onClick={() => deleteTask(day.id, task.id)}
                    className="delete-btn"
                  >
                    ×
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;