import { useState } from 'react';
import loginIcons from '../asset/signin.gif'
import { FaEye } from "react-icons/fa6";
import { FaEyeSlash } from "react-icons/fa";
import {Link} from 'react-router-dom'

function Login() {

  const [showPassword, setShowPassword]=useState(false);

  const [data, setData] =useState({
    email: "",
    password: ""
  })

  const handleOnChange = (e)=>{
    const {name , value} = e.target

    setData((prev)=>{
      return(
        {
          ...prev,
          [name] : value
        }
      )
    })
  }

  const handleSubmit =(e)=>{
    e.preventDefault()
  }

  return (
    <section id='login'>
      <div className='mx-auto container p-4'>

        <div className='bg-white p-5 w-full max-w-sm mx-auto'>
           <div className='w-20 h-20 mx-auto'>
             <img src={loginIcons} alt="login icons"/>            
           </div>

           <form  className='pt-6 flex flex-col gap-2' onSubmit={handleSubmit}>
             <div className='grid'>
                <label>Email : </label>
                <div className='bg-slate-100 p-2'>
                  <input className='w-full h-full bg-transparent outline-none' 
                  type='email' 
                  name ="email"
                  value = {data.email}
                  onChange={handleOnChange}
                  placeholder='enter email'/>
                </div>
             </div>

              <div>
                <label>Password : </label>
                <div className='flex bg-slate-100 p-2'>
                  <input className='w-full h-full bg-transparent outline-none' 
                  type={showPassword ? "text": "password"} 
                  name='password'
                  value={data.password}
                  onChange={handleOnChange}
                  placeholder='enter password'/>
                  <div className='cursor-pointer text-xl' onClick={()=> setShowPassword((prev)=>!prev)}>
                    <span> 
                      {
                        showPassword ? (
                          <FaEye />
                        ):
                        (
                          <FaEyeSlash />
                        )
                      }
                    </span>
                  </div>
                </div>
                <Link to={'/forgot-password'} className='block  w-fit ml-auto hover:underline hover:text-red-500'>Forgot Password?</Link>
             </div>
             <button className='block bg-red-600 hover:bg-red-700 text-white mx-auto mt-6 px-6 py-2 w-full max-w-[150px] rounded-full hover:scale-110 transition-all'>Login</button>
           </form>
           <p className='my-4'>Don't have an account? <Link to={"/Sign-Up"} className='text-red-600 hover:text-red-700 hover:underline'>SignUp</Link></p>   
        </div>   

      </div>
    </section>
    
  )
}

export default Login
