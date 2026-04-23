import Link from 'next/link';
import React from 'react';

const Header = () => {
    return (
       <header className="px-4 py-3 border-b-2 border-gray-500 flex justify-between items-center flex-wrap  ">

          <Link href={"/"} className="text-lg font-semibold">😊 Dev_Story</Link>

         <nav>
            <Link href={"/About"} className="px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-200">About</Link>
            <Link href={"/Login"} className="px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-200">Login</Link>
            <Link href={"/Register"} className="px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-200">Register</Link>
            <Link href={"/About/contact"} className="px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-200">Contact</Link>
            <Link href={"/About/teams"} className="px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-200">Teams</Link>
         </nav>

        </header>
    );
};

export default Header;