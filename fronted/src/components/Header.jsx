import React, { useState } from "react";
import { Avatar, Button, Navbar, TextInput } from "flowbite-react";
import { Link, useLocation } from "react-router-dom";
import { AiOutlineSearch, AiOutlineMenu, AiOutlineClose } from "react-icons/ai";
import { FaMoon } from "react-icons/fa";
import { useSelector } from "react-redux";
import { Dropdown } from "flowbite-react";


function Header() {
  const path = useLocation().pathname;
  const [menuOpen, setMenuOpen] = useState(false); // 👈 controls menu open/close
const {currentUser}=useSelector(state=>state.user)
  return (
    <Navbar fluid rounded className="border-b-2 bg-white dark:bg-gray-900 relative">
      {/* Left: Logo */}
      <Link
        to="/"
        className="self-center whitespace-nowrap text-xl font-semibold dark:text-white"
      >
        <span className="px-2 py-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-lg text-white">
          Raj
        </span>
        Blog
      </Link>

      {/* Right section */}
      <div className="flex items-center gap-2 md:order-2">
        {/* Search box for large screens */}
        <form className="hidden lg:inline">
          <TextInput
            type="text"
            placeholder="Search..."
            rightIcon={AiOutlineSearch}
          />
        </form>

        {/* Search icon for mobile */}
        <Button color="gray" className="lg:hidden">
          <AiOutlineSearch />
        </Button>

        {/* Dark mode button */}
        <Button className="w-12 h-10 hidden sm:inline" color="gray" pill>
          <FaMoon />
        </Button>

{currentUser?(
  <Dropdown arrowIcon={false} inline label={
    <Avatar alt="user" img={currentUser.profilePicture} rounded></Avatar>
  }>
  {/* <Dropdown.Header> */}
              <span className='block text-sm'>@{currentUser.username}</span>
              <span className='block text-sm font-medium truncate'>
                {currentUser.email}
              </span>
            {/* </Dropdown.Header> */}
  <Link to={'/dashboard?tab=profile'}>
              Profile
            </Link>
            <div>Sign out</div>
            
  </Dropdown>
): 
(
<Link to="/signin">
          <Button className="purpleToBlue" outline>
            Sign In
          </Button>
        </Link>
)
}
        {/* Sign in button */}
        

        {/* Hamburger menu icon (visible on small screens) */}
        <button
          className="text-2xl md:hidden text-gray-700 dark:text-white"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <AiOutlineClose /> : <AiOutlineMenu />}
        </button>
      </div>

      {/* Links section */}
      <div
        className={`${
          menuOpen ? "flex" : "hidden"
        } flex-col md:flex md:flex-row md:items-center md:gap-6 absolute md:static top-16 left-0 w-full md:w-auto bg-white dark:bg-gray-900 md:bg-transparent p-4 md:p-0 border-t md:border-none`}
      >
        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          className={`text-purple-600 hover:text-purple-800 font-medium ${
            path === "/" ? "underline" : ""
          }`}
        >
          Home
        </Link>

        <Link
          to="/about"
          onClick={() => setMenuOpen(false)}
          className={`text-blue-600 hover:text-blue-800 font-medium ${
            path === "/about" ? "underline" : ""
          }`}
        >
          About
        </Link>

        <Link
          to="/project"
          onClick={() => setMenuOpen(false)}
          className={`text-indigo-600 hover:text-indigo-800 font-medium ${
            path === "/project" ? "underline" : ""
          }`}
        >
          Project
        </Link>
      </div>
    </Navbar>
  );
}

export default Header;
