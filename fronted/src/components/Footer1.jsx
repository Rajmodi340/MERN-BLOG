import React from 'react'
import { Footer } from 'flowbite-react'
import { Link } from 'react-router-dom'
import { FaInstagram, FaGithub, FaLinkedin, FaTwitter, FaFacebook } from "react-icons/fa";
function Footer1() {
  const socialLinks = [
    {
      icon: <FaInstagram />,
      url: "https://www.instagram.com/",
      color: "hover:text-pink-500",
    },
    {
      icon: <FaGithub />,
      url: "https://github.com/",
      color: "hover:text-gray-400",
    },
    {
      icon: <FaLinkedin />,
      url: "https://www.linkedin.com/",
      color: "hover:text-blue-600",
    },
    {
      icon: <FaTwitter />,
      url: "https://twitter.com/",
      color: "hover:text-sky-500",
    },
    {
      icon: <FaFacebook />,
      url: "https://facebook.com/",
      color: "hover:text-blue-500",
    },
  ];
  return (
   <Footer className='border border-t-8 border-teal-500 '>
    <div className='w-full max-w-7xl mx-auto'>
      <div className='grid w-full justify-between sm:flex md:grid-cols-1'>
        <div className='mt-5'>
           <Link
        to="/"
        className="self-center whitespace-nowrap text-lg sm:text-xl font-semibold dark:text-white"
      >
        <span className="px-2 py-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-lg text-white">
          Raj
        </span>
        Blog
      </Link>
        </div>
        <div className='grid grid-cols-2 gap-8 mt-4 sm:grid-cols-3 sm:gap-6'>
<div className="flex flex-col space-y-2">
<label className="text-white text-lg font-semibold">ABOUT</label>
<a
  href="https://www.100jsprojects.com"
  target="_blank"
  rel="noopener noreferrer"
  className="text-blue-600 hover:underline"
>
  100 JS Projects
</a>
<a
  href="/about"
  target="_blank"
  rel="noopener noreferrer"
  className="text-blue-600 hover:underline"
>
 Raj Blog
</a>

</div>


<div className="flex flex-col space-y-2">
<label className="text-white text-lg font-semibold">FOLLOW US</label>
<a
  href="https://github.com/Rajmodi340"
  target="_blank"
  rel="noopener noreferrer"
  className="text-blue-600 hover:underline"
>
 Github
</a>
<a
  href="https://www.linkedin.com/in/raj-modi-0ab98a288/"
  target="_blank"
  rel="noopener noreferrer"
  className="text-blue-600 hover:underline"
>
Linkedin
</a>

</div>
<div className="flex flex-col space-y-2">
<label className="text-white text-lg font-semibold">LEGAL</label>
<a
  href="#"
 
  className="text-blue-600 hover:underline"
>
 Privacy Policy
</a>
<a
  href="#"
 
  className="text-blue-600 hover:underline"
>
 Terms & Conditions
</a>

</div>
        </div>
      </div>
        <div className="w-full">
  {/* Custom divider instead of <Footer.Divider /> */}
  <div className="border-t border-gray-600 my-4"></div>

  {/* Copyright section */}
  <div className="w-full sm:flex sm:items-center sm:justify-between">
    <p className="text-sm text-gray-400">
      © {new Date().getFullYear()}{" "}
      <a href="#" className="hover:underline">
        Raj Blog
      </a>
      . All Rights Reserved.
    </p>
  </div>
   <div className="flex justify-center space-x-6 mt-6 text-2xl text-gray-300">
      {socialLinks.map((link, index) => (
        <a
          key={index}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`transition-colors duration-300 ${link.color}`}
        >
          {link.icon}
        </a>
      ))}
    </div>
</div>
    </div>
   </Footer>
  )
}

export default Footer1
