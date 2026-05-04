'use client'; 
import React, { useContext, useSyncExternalStore } from 'react';
import { AuthContext } from '@/context/AuthContext'; 
import { useRouter } from 'next/navigation';
import { toast } from 'react-hot-toast';
import Image from 'next/image';
import Link from 'next/link';
import NavLink from './NavLink';
import logo from '@/assets/logo.png';

const subscribe = () => () => {};

const Navbar = () => {
  const { user, setUser } = useContext(AuthContext);
  const router = useRouter();
  
  const isClient = useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  );

  const handleLogout = () => {
    setUser(null);
    toast.success("Logged out successfully");
    router.push('/login');
  };

  // Only show user data if we are confirmed to be in the browser
  const activeUser = isClient ? user : null;

  return (
    <nav className="container my-6 flex justify-between mx-auto items-center px-4">
      <div>
        <Link href="/">
          <Image src={logo} alt="logo" width={120} height={120} priority />
        </Link>
      </div>

      <ul className="flex gap-6 items-center text-gray-700 font-semibold">
        <li><NavLink href="/">Home</NavLink></li>
        <li><NavLink href="/animals">All Animals</NavLink></li>
        {activeUser && <li><NavLink href="/myProfile">My Profile</NavLink></li>}
      </ul>

      <div className="flex items-center gap-4">
        {activeUser ? (
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-gray-100 p-1 pr-4 rounded-full border border-gray-200">
              <div className="w-10 h-10 rounded-full bg-gray-900 flex items-center justify-center text-white font-bold border-2 border-white">
                {activeUser.name?.charAt(0).toUpperCase()}
              </div>
              <span className="text-sm font-bold text-gray-800">{activeUser.name}</span>
            </div>
            <button onClick={handleLogout} className="text-sm font-bold text-red-500">
              Logout
            </button>
          </div>
        ) : (
          <div className="flex gap-2">
            <Link href="/login">
              <button className="bg-gray-900 text-white px-6 py-2 rounded-xl font-bold">Login</button>
            </Link>
            <Link href="/register">
              <button className="border border-gray-900 text-gray-900 px-6 py-2 rounded-xl font-bold">Register</button>
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;