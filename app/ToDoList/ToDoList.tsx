import TaskInput from '~/TaskInput';
import styles from './toDoList.module.scss';
import TaskList from '~/TaskList';
import { useState } from 'react';
import { Todo } from '~/@types/todo.types';

export default function ToDoList() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [currentTodo, setCurrentTodo] = useState<Todo | null>(null);

  const doneTodos = todos.filter((list) => {
    return list.done;
  });

  const todoTask = todos.filter((list) => {
    return !list.done;
  });

  const addTodo = (name: string) => {
    const todo: Todo = {
      name,
      done: false,
      id: new Date().toISOString()
    };

    setTodos((prev) => [...prev, todo]);
  };

  const handleDone = (id: string, done: boolean) => {
    setTodos((prev) => {
      return prev.map((todo) => {
        return todo.id === id ? { ...todo, done } : todo;
      });
    });
  };

  const startEdit = (id: string) => {
    const foundedTodo = todos.find((todo) => todo.id === id) || null;
    if (foundedTodo) setCurrentTodo(foundedTodo);
  };

  const editTodo = (name: string) => {
    setCurrentTodo((prev) => {
      if (prev) return { ...prev, name };
      return prev;
    });
  };

  const finishTodo = () => {
    setTodos((prev) =>
      prev.map((todo) => {
        return todo.id === currentTodo?.id ? currentTodo : todo;
      })
    );
    setCurrentTodo(null);
  };

  const deleteTodo = (id: string) => {
    if (currentTodo && currentTodo.id === id) {
      setCurrentTodo(null);
    }
    setTodos((prev) => {
      // Find the index of the todo to be deleted
      const foundIndex = prev.findIndex((todo) => todo.id === id);
      if (foundIndex !== -1) {
        const result = [...prev]; // Create a copy of the previous state for immutability
        result.splice(foundIndex, 1); // Remove the todo at the found index (splice function accept 3 parameters: start index, delete count, items to add)
        return result;
      }
      return prev; // You can use setTodos with todos.filter((todo) => todo.id !== id) as well (but the performance is not as good as this approach when the list is long)
    });
  };

  return (
    <div className={styles.todoListContainer}>
      <div className={styles.todoListTitle}>ToDoList</div>
      <div className={styles.todoListInput}>
        <TaskInput addTodo={addTodo} currentTodo={currentTodo} editTodo={editTodo} finishTodo={finishTodo} />
      </div>
      <div className={styles.todoListTasks}>
        <TaskList todos={todoTask} handleDone={handleDone} startEdit={startEdit} deleteTodo={deleteTodo} />
        <TaskList todos={doneTodos} handleDone={handleDone} startEdit={startEdit} deleteTodo={deleteTodo} />
      </div>
    </div>
  );
}
