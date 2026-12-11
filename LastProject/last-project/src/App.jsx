
import { Outlet, NavLink } from 'react-router';
import { useContext } from 'react';
import { AuthContext } from './Contexts/AuthContext';

const App = () => {
  const { isAuthenticated, logout } = useContext(AuthContext);

  return (
    <div>
      <header className='bg-white shadow-2xl rounded-2xl flex justify-around gap-4 h-20 items-center'>
        <div>
          <h1>My Blog post</h1>
        </div>

        <nav>
          <NavLink
            className={({ isActive }) => isActive ? 'bg-blue-600 text-white text-2xl font-bold rounded-md  p-1' : 'font-bold capitalize text-2xl'}


            to="/">Home</NavLink> |{' '}
          {isAuthenticated ? (
            <>
              <NavLink
                className={({ isActive }) => isActive ? 'bg-blue-600 text-white text-2xl font-bold rounded-md  p-1' : 'font-bold capitalize text-2xl'}

                to="/create">Create Post</NavLink> |{' '}
              <button
                className='bg-red-600 text-white rounded-md p-2'

                onClick={logout}>Logout</button>
            </>
          ) : (
            <NavLink
              className='bg-red-600 text-white text-2xl font-bold rounded-md p-1'


              to="/login">Login</NavLink>
          )}
        </nav>
      </header>


      <hr />
      <Outlet />
    </div>
  );
};

export default App;
