import { Outlet,NavLink } from "react-router"

const App = () => {
  return (
    <div>
      <header className="bg-white shadow-md w-full fixed ">

         <nav>
         

         
          <div className="flex justify-between p-5  px-10 flex-wrap  ">
            <div className="px-15">
              <h1 className="text-red-800 capitalize text-2xl font-semibold">recipe book</h1>
            </div>
            <div className="flex justify-center gap-4 items-center px-15 flex-wrap text-xl font-semibold capitalize">
            <NavLink
            className={({isActive})=>(isActive ? 'text-rose-500':undefined)}
           
            
            to= '/'>Home</NavLink>
          <NavLink
           className={({isActive})=>(isActive ? 'text-rose-500':undefined)}
          
          to= 'recipes'>Reciepes</NavLink>
          <NavLink
           className={({isActive})=>(isActive ? 'text-rose-500':undefined)} to= 'category'>Category</NavLink>
            </div>
          
          </div>
          
          

         
         
         </nav>
      </header>
      <Outlet/>
      
    </div>
  )
}

export default App
