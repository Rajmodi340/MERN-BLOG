import { Button, Label, TextInput,Spinner,Alert } from 'flowbite-react'
import React from 'react'
import { useState } from 'react'
import { IoEye } from "react-icons/io5";
import { IoEyeOff } from "react-icons/io5";
import { Link } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
import Oauth from '../components/Oauth';
function Signup() {
    const [formData, setFormData] = useState({});
      const [errorMessage, setErrorMessage] = useState(null);
       const [loading, setLoading] = useState(false);
      const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
 const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value.trim() });
    // console.log(formData)
  };
  const togglePassword = () => setShowPassword(!showPassword);
   const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.username || !formData.email || !formData.password) {
      return setErrorMessage('Please fill out all fields.');
    }
    try{
 setLoading(true);
      setErrorMessage(null);
      const res=await fetch("/api/auth/signup",{
         method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      const data = await res.json();
      if (data.success === false) {
        return setErrorMessage(data.message);
      }
       setLoading(false);
      if(res.ok) {
        navigate('/signin');
      }
    }
    catch(error){
  setErrorMessage(error.message);
      setLoading(false);
    }
  }
  return (
    <div className='min-h-screen mt-20'>
      <div className='flex p-3 max-w-3xl mx-auto flex-col md:flex-row md:items-center gap-5'>
        {/* left div */}
        <div className='flex-1'>
           <Link
        to="/"
        className=" text-4xl font-semibold dark:text-Black "
      >
        <span className="px-2 py-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-lg text-white">
          Raj
        </span>
       
        Blog
      </Link>
      <p className='text-m mt-5'>
            This is a demo project. You can sign up with your email and password
            or with Google.
          </p>
        </div>
        {/* right div */}
        <div className='flex-1'>
          <form className='flex flex-col gap-4'  onSubmit={handleSubmit}>
<div>
  
<label value="your name">Your username</label>
  <TextInput
                type='text'
                placeholder='Username'
                id='username'
              onChange={handleChange}
              />
</div>
<div>
              <label value="your name">Your email</label>
              <TextInput
                type='email'
                placeholder='name@company.com'
                id='email'
              onChange={handleChange}
              />
            </div>

<div className="relative w-full">
      <label htmlFor="password" className="block mb-2 text-gray-800">
        Your Password
      </label>

      <input
        className="w-full rounded-full outline-none bg-transparent border border-gray-400 placeholder-gray-400 px-[20px] py-[10px]"
        type={showPassword ? 'text' : 'password'}
        placeholder="Password"
        id="password"
        onChange={handleChange}
      />

      <div
        onClick={togglePassword}
        className="absolute top-[45px] right-[20px] cursor-pointer"
      >
        {showPassword ? (
          <IoEyeOff className="w-[25px] h-[25px] text-gray-600" />
        ) : (
          <IoEye className="w-[25px] h-[25px] text-gray-600" />
        )}
      </div>
    </div>

            <Button  
              type='submit'  disabled={loading}>{loading ? (
                <>
                  <Spinner size='sm' />
                  <span className='pl-3'>Loading...</span>
                </>
              ) : (
                'Sign Up'
              )}
              
              </Button>
              <Oauth></Oauth>
          </form>
           <div className='flex gap-2 text-sm mt-5'>
            <span className="text-gray-900">Have an account?</span>
            <Link to='/signin' className='text-blue-500'>
              Sign In
            </Link>
          </div>
           {errorMessage && (
            <Alert className='mt-5' color='failure'>
              {errorMessage}
            </Alert>
          )}
        </div>
      </div>
    </div>
  )
}

export default Signup
