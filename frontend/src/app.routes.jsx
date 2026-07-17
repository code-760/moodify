import { createBrowserRouter } from 'react-router-dom';
import Login from './Feature/Auth/pages/Login';
import Faceexpression from './Feature/Expression/Components/Faceexpression';
import Registration from './Feature/Auth/pages/Registration';

export const route = createBrowserRouter([
  {
    path: '/',
    element: <Login />,
  },
  {
    path: '/registration',
    element: <Registration />,
  },
  {
    path: '/Faceexpression',
    element: <Faceexpression/>,
  },
]);
