import React from 'react';
import { Link, NavLink } from 'react-router';

import Banner from './Banner';

const Navbar = () => {
    const links = <>
        <NavLink className={({isActive})=>isActive?'text-[#0EA106]':''} to='/'><li>Home</li></NavLink>
        <NavLink className={({isActive})=>isActive?'text-[#0EA106]':''}  to='/myBookings'><li>My-Bookings</li></NavLink>
        <NavLink className={({isActive})=>isActive?'text-[#0EA106]':''} to='/blogs'><li>Blogs</li></NavLink>
        <NavLink className={({isActive})=>isActive?'text-[#0EA106]':''} to='/contactUs'><li>Contact Us</li></NavLink>
    </>
    return (
        <>
            <div className="navbar bg-base-100 shadow-sm px-5 mx-auto">
                <div className="navbar-start">
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                        </div>
                        <ul
                            tabIndex={0}
                            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                                {links}
                        </ul>
                    </div>
                    <div className='flex gap-2'>
                        <img src='/logo.png' alt="" />
                        <Link to='/' className='text-3xl font-extrabold text-[#0F0F0F70]'>Law.BD</Link>
                    </div>
                </div>
                <div className="navbar-center hidden lg:flex">
                    <ul className="flex gap-6 text-[#0F0F0F70] text-[18px] px-1">
                        {links}
                    </ul>
                </div>
                <div className="navbar-end">
                    <a className="bg-[#0EA106] text-white text-xl font-bold px-8 py-4 rounded-full">Contact Now</a>
                </div>
            </div>
            <Banner></Banner>
        </>
    );
};

export default Navbar;