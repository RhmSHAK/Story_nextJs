import Link from 'next/link';
import React from 'react';

const DashBoardLayout = ({ children }) => {
    return (
        <div className="grid grid-cols-12 gap-4 min-h-screen">

           <div className="col-span-3 bg-gray-100 border-r-2">
                 <Link href={"/"} className="text-lg p-4  font-semibold">😊 Dev_Story</Link>

                <div className="flex flex-col  gap-5 mt-8 py-3 px-4">

                    <Link className="bg-sky-300 hover:bg-amber-200 w-full  py-2 px-4 text-center" href="/dashboard/add-story">Add Story</Link>

                    <Link className="bg-sky-300 hover:bg-amber-200 w-full py-2 px-4 text-center" href="/dashboard/my-profile">My Profile</Link>

                    <Link className="bg-sky-300 hover:bg-amber-200 w-full py-2 px-4 text-center" href="/dashboard/settings">Setting</Link>

                </div>

           </div>

           <div className="col-span-9">
               {children}
           </div>
        </div>
    );
};

export default DashBoardLayout;