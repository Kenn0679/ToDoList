import { createBrowserRouter } from 'react-router';
import Home from './routes/home';
import About from './routes/about';

const router = createBrowserRouter([
  {
    path: '/',
    Component: Home
  },
  {
    path: '/about',
    Component: About
  }
]);

export default router;
