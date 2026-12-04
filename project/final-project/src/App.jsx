import React from 'react'
import { Outlet } from 'react-router-dom'
import { NavLink } from 'react-router-dom'


const App = () => {
  return (
    <div className='bg-white shadow-2xl flex justify-around p-4 h-16'>
      <h2 className='font-bold text-red-600 capitalize text-2xl'>Recipe  book</h2>
      <nav className='flex justify-between gap-4 capitalize text-2xl font-bold'>
       <NavLink to="/" 
      className={({isActive})=>(isActive  ? 'text-red-600 ': undefined)}
       
       
       >
          Home
        </NavLink>
        <NavLink to="recipes"
          className={({isActive})=>(isActive  ? 'text-red-600 ': undefined)}
        >
          Recipes
        </NavLink>
          <NavLink to="category"
              className={({isActive})=>(isActive  ? 'text-red-600 ': undefined)}>
          Category
        </NavLink>
      </nav>
      <Outlet/>
      
      
    </div>
  )
}

export default App
