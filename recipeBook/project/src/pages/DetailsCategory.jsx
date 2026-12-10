import React from 'react'
import { useParams, Link } from 'react-router'
import { recipes } from './Reciepes'

const DetailsCategory = () => {
  const { categoryId } = useParams()
  console.log(categoryId)
  const inf = recipes.filter(recipe => recipe.category == categoryId)
  return (
    <div className='bg-white w-1/3 shadow-2xl rounded-sm py-3 px-2'>
      <h2 className='font-bold capitalize'>{inf[0]?.category} recipes</h2>
      <div className='border-2 p-2'>
        {
          recipes.map(recipe => (
            <div>

            </div>
          ))
        }
        <Link to={`/recipes/${inf[0]?.id}`}>
          <p className='font-bold capitalize'>{inf[0]?.title}</p>
          <span className='text-gray-500'>{inf[0]?.description}</span>
        </Link>

      </div>


    </div>
  )
}

export default DetailsCategory
