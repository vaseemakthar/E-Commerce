import React from 'react'
import { useState } from 'react';
import loginIcons from '../asset/signin.gif'
import { FaEye } from "react-icons/fa6";
import { FaEyeSlash } from "react-icons/fa";
import {Link} from 'react-router-dom'
import imageTobase64 from '../helpers/imageTobase64'

const SignUp = () => {

   const [showPassword, setShowPassword]=useState(false);
   const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
    const [data, setData] =useState({
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      profilepicture: ""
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

    const handleUploadPicture = async(e)=>{
      const file =e.target.files[0]

      const imagePicture = await imageTobase64(file)

      setData((prev)=>{
        return(
          {
            ...prev,
            profilepicture: imagePicture
          }
        )
      })

    }
  
    const handleSubmit =(e)=>{
      e.preventDefault()
    }
  
  return (
     <section id='signup'>
       <div className='mx-auto container p-4'>
 
         <div className='bg-white p-5 w-full max-w-sm mx-auto'>
            <div className='w-20 h-20 mx-auto relative overflow-hidden rounded-full'>
              <div>
                <img src={data.profilepicture || loginIcons} alt="login icons"/>   
              </div>
              <form>
                <label>
                  <div className='text-xs bg-slate-200/80 pb-4 pt-2 cursor-pointer text-center absolute bottom-0 w-full'>
                    Upload Photo
                  </div> 
                  <input type="file" className='hidden' onChange={handleUploadPicture}/>
                </label>
              </form>        
            </div>
 
            <form className='pt-6 flex flex-col gap-2' onSubmit={handleSubmit}>

              <div className='grid'>
                 <label>name : </label>
                 <div className='bg-slate-100 p-2'>
                   <input className='w-full h-full bg-transparent outline-none' 
                   type='text' 
                   name ="name"
                   value = {data.name}
                   onChange={handleOnChange}
                   required
                   placeholder='enter your name'/>
                 </div>
              </div>

              <div className='grid'>
                 <label>email : </label>
                 <div className='bg-slate-100 p-2'>
                   <input className='w-full h-full bg-transparent outline-none' 
                   type='email' 
                   name ="email"
                   value = {data.email}
                   onChange={handleOnChange}
                   required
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
                   required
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
              </div>

               <div>
                 <label>Confirm Password : </label>
                 <div className='flex bg-slate-100 p-2'>
                   <input className='w-full h-full bg-transparent outline-none' 
                   type={showConfirmPassword ? "text": "password"} 
                   name='confirmPassword'
                   value={data.confirmPassword}
                   onChange={handleOnChange}
                   required
                   placeholder='enter confirm password'/>
                   <div className='cursor-pointer text-xl' onClick={()=> setShowConfirmPassword((prev)=>!prev)}>
                     <span> 
                       {
                         showConfirmPassword ? (
                           <FaEye />
                         ):
                         (
                           <FaEyeSlash />
                         )
                       }
                     </span>
                   </div>
                 </div>
              </div>

              <button className='block bg-red-600 hover:bg-red-700 text-white mx-auto mt-6 px-6 py-2 w-full max-w-[150px] rounded-full hover:scale-110 transition-all'>SignUp</button>
            </form>
            <p className='my-4'>Already have an account? <Link to={"/login"} className='text-red-600 hover:text-red-700 hover:underline'>LogIn</Link></p>   
         </div>   
 
       </div>
     </section>
     
   )
}

export default SignUp
