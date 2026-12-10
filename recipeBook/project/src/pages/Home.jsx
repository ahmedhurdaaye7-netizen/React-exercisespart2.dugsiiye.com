import { Link } from 'react-router'

const Home = () => {
  return (
    <div className=' py-30 min-h-screen w-full space-y-2'>
      <div className='text-center '>
        <div>
          <h1 className='text-3xl font-bold capitalize mb-3'>welcome to ourrecipe book</h1>
          <p>discover delecious recipes and start cooking today</p>

        </div>
        <div className='w-full flex justify-center items-center gap-5'>
          <Link to='/recipes' >
            <div className='bg-red-500 text-white w-55  h-25 py-3 mt-5 rounded-2xl shadow-md'>

              <h2 className='font-bold capitalize text-2xl'>browse recipes</h2>
              <p className='text-gray-200 capitalize'>explore our collection of delecious recieps</p>
            </div>
          </Link>
          <Link to='/category'>
            <div className='bg-red-500 text-white w-55  h-25 py-3 mt-5 rounded-2xl shadow-md'>
              <h2 className='font-bold capitalize text-2xl'>recipes categories</h2>
              <p className='text-gray-200 capitalize'> find recipes by category</p>
            </div>
          </Link>

        </div>

      </div>

    </div>
  )
}

export default Home
