"use client"
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react';
import NavLink from './NavLink';

const Header = () => {

   const pathname = usePathname();
   console.log(pathname)
   // if(pathname.includes("/dashboard")){
   //  return null;
   // }
   if(pathname.startsWith("/dashboard")){
    return <></>;
   }

    return (
       <header className="px-4 py-3 border-b-2 border-gray-500 flex justify-between items-center flex-wrap  ">

          <Link href={"/"} className="text-lg font-semibold">😊 Dev_Story</Link>

         <nav className="space-x-5">
            <NavLink href={"/About"} >About</NavLink>

            <NavLink href={"/Tutorials"} >Tutorials</NavLink>

            <NavLink href={"/stories"} >Stories</NavLink>

            <NavLink href={"/Login"} >Login</NavLink>

            <NavLink href={"/Register"} >Register</NavLink>

            {/* <Link href={"/About/contact"} className="px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-200">Contact</Link>

            <Link href={"/About/teams"} className="px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-200">Teams</Link> */}
         </nav>

        </header>
    );
};

export default Header;