import { createBrowserRouter, redirect } from 'react-router';

import NotFound from './pages/NotFound'
import Home from './pages/Home'
import PostDetail from './pages/PostDetail'
import ProtectedRoute from './pages/ProtectedRoute'
import CreatePost from './pages/CreatePost'
import Login from './pages/Login'
import App from './App'
const router = createBrowserRouter([
    {
        path:'/',
        element:<App/>,
        errorElement:<NotFound/>,
        children:[
            {
            index :true,
            element:<Home/>
            },
            {
                path:'posts/:postId',
                element:<PostDetail/>
            },
            {
                path:'create',
                element:(
                    <ProtectedRoute>
                        <CreatePost/>
                    </ProtectedRoute>
                )
            },
            {
                path:'login',
                element:<Login/>
            }
        ]

    }
])
export default router