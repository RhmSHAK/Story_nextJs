"use client";
import { useRouter } from 'next/navigation';
import React from 'react';

const Banner = () => {

    const router = useRouter();

    const handleBtn = () => {
        // alert('Share your story with us!');
        const password = prompt(' enter your password:');
        if (password === '1234') {
            console.log(router)
            alert('Welcome to the dashboard!');
            router.push('/dashboard');
        }
        else{
            alert("Enter password error")
        }
    }

    return (
        <div className='h-[400px] bg-slate-300 text-center flex flex-col items-center justify-center gap-4 rounded'>

            <h2 className='text-4xl font-bold'>Welcome to Our Website</h2>

            <button onClick={handleBtn} className='bg-sky-400 px-4 py-2 rounded cursor-pointer hover:bg-black text-white duration-200'>Share-Story</button>
        </div>
    );
};

export default Banner;      