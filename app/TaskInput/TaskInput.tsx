import { ChangeEvent, useState } from 'react';
import styles from './taskInput.module.scss';
import { Todo } from '~/@types/todo.types';

interface TaskInputProps {
  addTodo: (name: string) => void;
  currentTodo: Todo | null;
  editTodo: (name: string) => void;
  finishTodo: () => void;
}

export default function TaskInput(props: TaskInputProps) {
  const { addTodo, currentTodo, editTodo, finishTodo } = props;
  const [name, setName] = useState<string>('');

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (currentTodo) {
      finishTodo();
    } else {
      addTodo(name);
      setName('');
    }
  };
  const onChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target;

    if (currentTodo) {
      editTodo(value);
    } else {
      setName(value);
    }
  };

  return (
    <div>
      <h1 className={styles.title}></h1>
      <form className={styles.form} onSubmit={handleSubmit}>
        <input
          type='text'
          placeholder='caption goes here'
          value={currentTodo ? currentTodo.name : name}
          onChange={onChange}
        />
        <button type='submit'> {currentTodo ? '✔️' : '➕'}</button>
      </form>
    </div>
  );
}
