import React from 'react'

import { Link } from 'react-router';
  export const recipes = [
    {
      id: 1,
      title: 'Classic Chocolate Cake',
      description: 'Rich and moist chocolate cake perfect for any occasion',
      category: 'desserts',
      ingredients: [
        '2 cups flour',
        '1 cup sugar',
        '3 eggs',
        '1 cup milk'
      ],
      instructions: [
        'Mix dry ingredients',
        'Add wet ingredients',
        'Bake at 350°F for 25 minutes'
      ]
    },
    {
      id: 2,
      title: 'Spaghetti Carbonara',
      description: 'Traditional Italian pasta with creamy egg sauce',
      category: 'dinner',
      ingredients: [
        'Spaghetti',
        'Eggs',
        'Pecorino cheese',
        'Black pepper'
      ],
      instructions: [
        'Cook pasta',
        'Mix eggs and cheese',
        'Combine while hot'
      ]
    }
  ];

const Reciepes = () => {

  return (
    <div className=' py-30 min-h-screen w-full space-y-2'>
      {/* <h2 className='text-center'>reciepes page</h2> */}
   
         <h2 className='text-center text-2xl font-bold capitalize mb-6 '> all recipes</h2>
        <div className='flex justify-center gap-5'>
         
          {
            recipes.map(recipe => (
              
              <div key={recipe.id} className='bg-white flex flex-col gap-4 shadow-2xl rounded-2xl 
                p-5
                '>
                <h3 className='text-lg font-bold capitalize'>{recipe.title}</h3>
                <p>{recipe.description}</p>
                <Link to={`/recipes/${recipe.id}`} className='bg-red-200 w-20 p-2 rounded-md text-red-800 capitalize'>{recipe.category}</Link>

              </div>
            ))
          }

        </div>


    </div>
  )
}

export default Reciepes
