import { Todo } from '~/@types/todo.types';
import styles from './TaskList.module.scss';

interface TaskListProps {
  doneTaskList?: boolean;
  todos: Todo[];
  handleDone: (id: string, done: boolean) => void;
  startEdit: (id: string) => void;
  deleteTodo: (id: string) => void;
}

export default function TaskList(props: TaskListProps) {
  const { doneTaskList, todos, handleDone, startEdit, deleteTodo } = props;
  return (
    <div className={styles.taskList}>
      <h2 className={styles.title}>{doneTaskList ? 'Done Tasks' : 'Tasks'}</h2>
      <div className={styles.taskContainer}>
        {todos.map((todo) => (
          <div className={styles.taskItem} key={todo.id}>
            <input
              type='checkbox'
              className={styles.taskCheckbox}
              aria-label='Mark task as done'
              checked={todo.done}
              onChange={(event) => handleDone(todo.id, event.target.checked)}
            />
            <span className={`${styles.taskName} ${todo.done ? styles.taskNameDone : ''}`}>{todo.name}</span>
            <div className={styles.taskAction}>
              <button className={styles.taskBtn} aria-label='Edit task' title='Edit' onClick={() => startEdit(todo.id)}>
                🖊️
              </button>
              <button
                className={styles.taskBtn}
                aria-label='Delete task'
                title='Delete'
                onClick={() => deleteTodo(todo.id)}
              >
                🗑️
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
