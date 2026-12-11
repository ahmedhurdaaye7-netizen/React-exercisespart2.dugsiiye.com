import React, { useContext } from 'react';
import { useNavigate, useLocation } from 'react-router';
import { AuthContext } from '../Contexts/AuthContext';

const Login = () => {
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogin = () => {
        login();
        // Redirect to the page the user was trying to access, or to home
        const from = location.state?.from?.pathname || '/';
        navigate(from, { replace: true });
    };

    return (
        <div className='max-w-2xl mx-auto bg-white shadow-2xl rounded-xl mt-4 p-4'>
            <h2>Login</h2>
            <p>You must log in to access the Create Post page.</p>
            <button
                className='bg-blue-500 text-white px-3  py-2 rounded-md '

                onClick={handleLogin}>Log In</button>
        </div>
    );
};

export default Login;
