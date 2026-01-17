import Logo from './Logo'
import { FaSearch } from "react-icons/fa";
import { FaUser } from "react-icons/fa";
import { FaShoppingCart } from "react-icons/fa";
import {Link} from 'react-router-dom'

const Header = () => {
  return (
    <header className='h-16 shadow-md bg-white'>
      <div className='container h-full mx-auto flex items-center justify-between px-4'>
         <div className=''>
            <Link to={"/"}>
              <Logo w={90} h={50}/>
            </Link>
         </div>

         <div className='hidden lg:flex items-center w-full justify-between max-w-sm border rounded-full focus-within:shadow border-gray-300'>
          <input className='w-full outline-none pl-3.5' type='text' placeholder='search product here...'/>
          <div className='flex items-center justify-center text-lg min-w-12.5 h-8 text-white bg-red-600 rounded-r-full'>
            <FaSearch />
          </div>
         </div>
        
        <div className='flex items-center gap-7'>
           <div className='text-2xl cursor-pointer'>
            <FaUser />
           </div>

           <div className='relative text-[24px] cursor-pointer'>
             <span> <FaShoppingCart /> </span>
             
             <div className='absolute -top-2 -right-3 flex items-center justify-center bg-red-600 text-white w-5 h-5 p-1 rounded-full'>
                <p className='text-sm'>0</p>
             </div>
           </div>

           <div>
              <Link to={"/login"} className='px-3 py-1 rounded-full text-white bg-red-600 hover:bg-red-700'>Login
             </Link>
           </div>

        </div>

      </div>
    </header>
  )
}

export default Header
