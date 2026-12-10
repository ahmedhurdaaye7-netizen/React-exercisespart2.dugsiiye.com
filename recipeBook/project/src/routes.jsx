import{createBrowserRouter} from 'react-router'
import App from './App'
import Home from './pages/Home'
import Reciepes from './pages/Reciepes'
import Category from './pages/Category'
import DetailsRecipes from './pages/DetailsRecipes'
import DetailsCategory from './pages/DetailsCategory'

const router = createBrowserRouter([
    {
    path:'/',
    element:<App/>,
    children:[
        {
          index:true,
          element:<Home/>  
        },
        {
        path:'recipes',
        element:<Reciepes/>
        },
        {
         path:'category',
         element:<Category/>,
         children:[
            {
            path:':categoryId',
            element:<DetailsCategory/>
            }
         ]
        
           
       
         
        },
        {
            path:'recipes/:recipeId',
            element:<DetailsRecipes/>

        }
       
         
       
    ]
    }


])
export default router