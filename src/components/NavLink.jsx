import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React, { use } from 'react';

const NavLink = ({ href, children }) => {

    const pathname = usePathname();


    return (
        <Link href={href} className={pathname.startsWith(href) && "bg-sky-500 px-2 py-2 rounded" }>
            {children}
        </Link>
    );
};

export default NavLink;