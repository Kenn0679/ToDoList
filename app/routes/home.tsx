import Count from '~/Count/Count';
import type { Route } from './+types/home';
import ToDoList from '~/ToDoList/ToDoList';

export function meta({}: Route.MetaArgs) {
  return [{ title: 'New React Router App' }, { name: 'description', content: 'Welcome to React Router!' }];
}

export default function Home() {
  return (
    <div>
      {/* <ToDoList /> */}
      <Count />
    </div>
  );
}
