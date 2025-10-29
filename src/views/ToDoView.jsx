import React, { useState } from 'react';
import { FaPlus, FaTrash, FaCheck, FaList, FaTasks, FaCheckCircle, FaInbox } from 'react-icons/fa';
import styles from '../assets/css/ToDoView.module.css';

const ToDoView = () => {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [filter, setFilter] = useState('all');

  const addTodo = () => {
    if (inputValue.trim()) {
      const newTodo = {
        id: Date.now(),
        text: inputValue.trim(),
        completed: false,
        createdAt: new Date()
      };
      setTodos([...todos, newTodo]);
      setInputValue('');
    }
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const clearCompleted = () => {
    setTodos(todos.filter(todo => !todo.completed));
  };

  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  const activeTodosCount = todos.filter(todo => !todo.completed).length;

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      addTodo();
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>
          <FaList className={styles.headerIcon} />
          Мои задачи
        </h1>
        <p className={styles.subtitle}>Простой и удобный планировщик</p>
      </div>

      <div className={styles.inputSection}>
        <div className={styles.inputContainer}>
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Что нужно сделать?"
            className={styles.input}
          />
          <button onClick={addTodo} className={styles.addButton}>
            <FaPlus className={styles.plusIcon} />
          </button>
        </div>
      </div>

      {todos.length > 0 && (
        <div className={styles.filters}>
          <button 
            className={`${styles.filterBtn} ${filter === 'all' ? styles.active : ''}`}
            onClick={() => setFilter('all')}
          >
            <FaInbox className={styles.filterIcon} />
            Все
          </button>
          <button 
            className={`${styles.filterBtn} ${filter === 'active' ? styles.active : ''}`}
            onClick={() => setFilter('active')}
          >
            <FaTasks className={styles.filterIcon} />
            Активные
          </button>
          <button 
            className={`${styles.filterBtn} ${filter === 'completed' ? styles.active : ''}`}
            onClick={() => setFilter('completed')}
          >
            <FaCheckCircle className={styles.filterIcon} />
            Выполненные
          </button>
        </div>
      )}

      <div className={styles.list}>
        {filteredTodos.length === 0 ? (
          <div className={styles.emptyState}>
            <FaInbox className={styles.emptyIcon} />
            <p>
              {todos.length === 0 
                ? 'Задач пока нет' 
                : 'Задачи не найдены'
              }
            </p>
          </div>
        ) : (
          filteredTodos.map(todo => (
            <div key={todo.id} className={`${styles.item} ${todo.completed ? styles.completed : ''}`}>
              <div className={styles.content}>
                <label className={styles.checkboxContainer}>
                  <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => toggleTodo(todo.id)}
                  />
                  <span className={styles.checkmark}>
                    {todo.completed && <FaCheck className={styles.checkIcon} />}
                  </span>
                </label>
                <span className={styles.text}>{todo.text}</span>
              </div>
              <button 
                onClick={() => deleteTodo(todo.id)}
                className={styles.deleteButton}
              >
                <FaTrash className={styles.deleteIcon} />
              </button>
            </div>
          ))
        )}
      </div>

      {todos.length > 0 && (
        <div className={styles.footer}>
          <span className={styles.count}>
            Активных задач: {activeTodosCount}
          </span>
          {todos.some(todo => todo.completed) && (
            <button onClick={clearCompleted} className={styles.clearButton}>
              Очистить выполненные
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default ToDoView;