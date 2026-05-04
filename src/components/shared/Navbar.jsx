import React from 'react';
import NavLink from './NavLink';
import Image from 'next/image';
import Link from 'next/link';
import logo from '@/assets/logo.png'

const Navbar = () => {
    return (
         <div className="container my-6 flex justify-between mx-auto items-center">
      {/* left empty div */}
      <div>
        <Image src={logo} alt="logo" width={120} hight={120} />
      </div>

      {/* nav menus */}
      <ul className="flex gap-3 justify-between items-center text-gray-700 font-semibold">
        <li>
          <NavLink href={"/"}>Home</NavLink>
        </li>
        <li>
          <NavLink href={"/animals"}>All Animals</NavLink>
        </li>
        <li>
          <NavLink href={"/myProfile"}>My Profile</NavLink>
        </li>
      </ul>

      {/* avatar and login button div */}
      <div className="flex gap-2 items-center">
        
        <Link href="/login">
          <button className="btn bg-gray-900 text-white">Login</button>
        </Link>
        <Link href="/register">
          <button className="btn bg-gray-900 text-white">Register</button>
        </Link>
      </div>
    </div>
  
    );
};

export default Navbar;