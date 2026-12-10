import React from 'react'
import { useParams, Link } from 'react-router'
import { recipes } from './Reciepes'


const DetailsRecipes = () => {
  const { recipeId } = useParams()
  const inf = recipes.find(recipe => recipe.id == recipeId)



  return (
    <div className='py-30 min-h-screen w-full space-y-2 flex justify-center'>
      <div className=' bg-white rounded-2xl shadow-md max-auto w-full max-w-2xl  p-2 '>
        <Link to='/recipes' className='text-red-600 capitalize'> ⬅️ back to recipes</Link>

        <div className='  flex justify-between items-center gap-8 p-7'>

          <div className='flex flex-col gap-4'>

            <h2 className='font-bold capitalize'>ingredients</h2>
            {
              inf?.ingredients?.map(ingredient => (
                <p className='text-sm capitalize'>{ingredient}</p>
              ))
            }
          </div>
          <div className='flex flex-col gap-4'>
            <h2 className='font-bold capitalize'>instructions</h2>
            {
              inf?.instructions?.map(instruction => (
                <p className='text-sm capitalize'>{instruction}</p>
              ))
            }
          </div>




        </div>
      </div>
    </div>
  )
}

export default DetailsRecipes
