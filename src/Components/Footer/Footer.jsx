import React from 'react';
import { Link, NavLink } from 'react-router';
import { FaLinkedin } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";

const Footer = () => {
    const links = <>
        <NavLink className={({ isActive }) => isActive ? 'text-[#0EA106]' : ''} to='/'><li>Home</li></NavLink>
        <NavLink className={({ isActive }) => isActive ? 'text-[#0EA106]' : ''} to='/myBookings'><li>My-Bookings</li></NavLink>
        <NavLink className={({ isActive }) => isActive ? 'text-[#0EA106]' : ''} to='/blogs'><li>Blogs</li></NavLink>
        <NavLink className={({ isActive }) => isActive ? 'text-[#0EA106]' : ''} to='/contactUs'><li>Contact Us</li></NavLink>
    </>
    return (
        <>
            <footer className="footer footer-horizontal footer-center bg-[#0F0F0F] text-primary-content p-10">
                <aside>
                    <div className='flex gap-2 mb-6'>
                        <img src='/logo.png' alt="" />
                        <Link to='/' className='text-3xl font-extrabold text-white'>Law.BD</Link>
                    </div>
                    <ul className="flex gap-8">
                        {links}
                    </ul>
                </aside>
                <hr className='w-full' />

                <nav>
                    <div className="grid grid-flow-col gap-4">
                        
                        <a href="https://www.linkedin.com/in/zakariya-hussain/" target='_blank'><FaLinkedin size={36}/></a>
                        <a href="https://www.facebook.com/zakariyahussain89" target='_blank'><FaFacebook size={36}/></a>
                        <a href="https://github.com/ZakariyaHussain" target='_blank'><FaGithub size={36}/></a>
                        
                    </div>
                </nav>
            </footer>
        </>
    );
};

export default Footer;