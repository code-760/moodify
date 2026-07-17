
import { Router } from 'react-router';
import Faceexpression from './Feature/Expression/Components/Faceexpression';
import Playlist from './Feature/Expression/Components/Playlist';
import './Style/Global.scss';
import { route } from './app.routes';
import { RouterProvider } from 'react-router-dom';
import { AuthProvider } from './Feature/Auth/auth.context';
import { SongProvider } from './Feature/Expression/Faseditst.context';

const App = () => {
  return (
    <div>
      <AuthProvider>
        <SongProvider>
          <RouterProvider router={route} />
        </SongProvider>
      </AuthProvider>
    </div>
  );
};

export default App;
