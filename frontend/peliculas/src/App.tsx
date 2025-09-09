import Login from './login/Login'
import './App.css'
import { useLocation, useRoutes } from 'react-router-dom'
import Movies from './movies/movies';

const AppRoutes = () => {
  const routes = useRoutes([
  {path: "/", element: <Login/>},
  {path: "/peliculas", element: <Movies/>}
]);
return routes;
}

function App() {
  const location = useLocation();

  return (
    <>
      <AppRoutes/>
    </>
  )
}

export default App
