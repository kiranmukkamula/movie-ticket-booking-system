import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, Search, X } from 'lucide-react';
import  {assets1}  from '../assets/show-assets/assets1.js';
import { AppContext } from '../context/AppContext.jsx';
import { toast } from 'react-toastify';
import axios from 'axios';
import { Navigate } from 'react-router-dom';
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate=useNavigate(); 
  const {userData,backendUrl,setUserData,setIsLoggedin}=useContext(AppContext)

  const logout=async()=>{
    try{
      axios.defaults.withCredentials=true
      const {data}=await axios.post(backendUrl + '/api/auth/logout')
      data.success && setIsLoggedin(false)
      data.success && setUserData(false)
      console.log("super ba",data)
      navigate('/')
    }
    catch(error)
    {
      toast.error(error.message)
    }
  }

  const sendVerificationOtp=async()=>{
    console.log("rey")
    try{
       console.log("hlo")
        //await is imp bcz axios gives a promise to return until then the control should not go to next line
        const {data}=await axios.post(backendUrl+'/api/auth/send-verify-otp',{},{
          withCredentials:true
        })
        console.log("hlo99")
        if(data.success)
        {
            console.log("vachesa ba")
            navigate('/emailverify')
            toast.success(data.message)
        }
        else{
          toast.error(data.message)
        }
    }
    catch(error) {
  console.error("AXIOS ERROR:", error)
  if (error.response) {
    console.error("Server responded:", error.response.data)
  } else if (error.request) {
    console.error("No response received:", error.request)
  } else {
    console.error("Error setting up request:", error.message)
  }
  toast.error(error.message)
}

  }

  return (
    <div className='fixed top-0 left-0 z-50 w-full flex items-center justify-between px-6 md:px-16 lg:px-36 py-5 bg-black/10'>
      <Link to='/' className='max-md:flex-1'>
        <img src={assets1.logo} alt='logo' className='w-36 h-auto' />
      </Link>

      {/* Mobile & Desktop Nav Links */}
      <div
        className={`max-md:absolute max-md:top-0 max-md:left-0 max-md:font-medium 
        max-md:text-lg z-50 flex flex-col md:flex-row items-center max-md:justify-center 
        gap-8 px-8 py-3 max-md:h-screen min-md:rounded-full backdrop-blur bg-black/70
        md:bg-white/10 md:border border-gray-300/20 overflow-hidden transition-all duration-300 ease-in-out
        ${isOpen ? 'max-md:w-full' : 'max-md:w-0 max-md:opacity-0 max-md:pointer-events-none'}`}>
        
        {/* Close icon */}
        <X
          onClick={() => setIsOpen(false)}
          className='md:hidden absolute top-6 right-6 w-6 h-6 cursor-pointer text-white'
        />
        <Link  onClick={()=>{scrollTo(0,0);setIsOpen(false)}} to='/' >Home</Link>
        <Link  onClick={()=>{scrollTo(0,0);setIsOpen(false)}} to='/Movies' >Movies</Link>
        <Link  onClick={()=>{scrollTo(0,0);setIsOpen(false)}} to='/'>Theaters</Link>
        <Link  onClick={()=>{scrollTo(0,0);setIsOpen(false)}} to='/'>Releases</Link>
        <Link  onClick={()=>{scrollTo(0,0);setIsOpen(false)}} to='/favorite'>Favorites</Link>
      </div>

      {/* Right Section */}
      <div className='flex items-center gap-8'>
        <Search className='max-md:hidden w-6 h-6 cursor-pointer' />
              {userData ?(<div className="flex justify-center items-center px-4 py-2 bg-primary hover:bg-primary-dull transition rounded-full cursor-pointer relative
               group">
                {userData.name[0].toUpperCase()}
                <div className=' absolute hidden group-hover:block top-0 right-0 z-10 text-white rounded pt-10'>
                   <ul className='list-none m-0 p-2 text-sm inline-flex flex-col'>
                    {!userData.isAccountVerified && <li onClick={sendVerificationOtp} className='py-1 px-2  cursor-pointer'>Verify Email</li>}
                    <li onClick={()=>navigate('/my-bookings')} className='py-1 px-2 whitespace-nowrap cursor-pointer pr-10'>My Bookings</li>
                    <li onClick={logout} className='py-1 px-2  cursor-pointer pr-10'>Logout</li>

                   </ul>
                  </div>
              </div>):(<button onClick={()=>navigate("/login")}
       className="px-4 py-1 sm:px-7 sm:py-2 bg-primary hover:bg-primary-dull transition rounded-full font-medium cursor-pointer">
            Login
        </button>)}
         

      </div>

      {/* Menu Icon */}
      <Menu
        onClick={() => setIsOpen(true)}
        className='max-md:ml-4 md:hidden w-8 h-8 cursor-pointer'
      />
    </div>
  );
};

export default Navbar;
