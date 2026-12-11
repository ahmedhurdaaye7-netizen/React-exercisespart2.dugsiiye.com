import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import {AuthProvider} from './Contexts/AuthContext.jsx'
import { PostsProvider } from './Contexts/PostContext.jsx'
import { RouterProvider } from 'react-router'
import router from './Routes.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <PostsProvider>
        <RouterProvider router={router}/>

      </PostsProvider>

    </AuthProvider>
 
  </StrictMode>,
)
