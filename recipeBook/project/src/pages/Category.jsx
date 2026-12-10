import React from 'react'
import { recipes } from './Reciepes'
import { Link, Outlet, } from 'react-router'
const Category = () => {
  return (
    <div className='py-30 min-h-screen w-full space-y-2  flex flex-col justify-center items-center' >
      <div className=' max-auto w-1/2 bg-white shadow-2xl rounded-2xl'>

        <h2 className='text-2xl font-bold capitalize'>all categories</h2>

        {
          recipes.map(recipe => (
            <div key={recipe.id} className='flex flex-col p-2' >
              <Link to={`/category/${recipe.category}`} className='bg-red-200 w-20 p-2 rounded-md text-red-800 capitalize'>{recipe.category}


              </Link>
              <p className='text-sm text-gray-600'>{recipe.title}</p>

            </div>
          ))
        }
      </div>

      <Outlet />

    </div>
  )
}

export default Category
