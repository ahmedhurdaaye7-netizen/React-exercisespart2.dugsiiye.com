import { createBrowserRouter } from 'react-router-dom'
import App from './App'

import Home from './pages/Home'
import NotFound from './pages/NotFound'
import Category from './pages/Category'
import Recipes from './pages/Recipes'
const router = createBrowserRouter([
   {
    path:'/',
    element:<App/>,
    errorElement: <NotFound/>,
    children:[
        {
        index:true,
        element:<Home/>
        },
        {
            path:'recipes',
            element:<Recipes/>
        },
        {
            path:'category',
            element:<Category/>
        }
    ]

   },

])
export default router