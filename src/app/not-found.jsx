import Link from 'next/link';
import React from 'react';

const NotFound404 = () => {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center">
            <h1>404 - Page Not Found</h1>
           <Link href={"/"} className="text-blue-500 hover:underline">Go back to Home</Link>

        </div>
    );
};

export default NotFound404;