import React from 'react';
import BookingCards from '../Components/Booking/BookingCards';
import { Link } from 'react-router';

const MyBookings = ({lawyer}) => {
    
    return (
        <div className='px-[20px] mx-auto'>
            <div className='bg-[#0F0F0F05] text-center rounded-2xl p-18 mt-20 space-y-4'>
                <h2 className='text-4xl font-extrabold text-[#0F0F0F]'>My Today Appointments</h2>
                <p className='text-[#0F0F0F80]'>Our platform connects you with verified, experienced Lawyers across various specialties — all at your convenience.</p>
            </div>
            {/* <BookingCards lawyers = {data}></BookingCards> */}
            <div className='grid grid-cols-1 gap-8'>
                <BookingCards lawyer={lawyer}></BookingCards>
            </div>
            <div className='text-center'>
                <Link to='/'><button className='btn text-xl font-bold px-6 py-2 rounded-full mt-6'>Go To Home</button></Link>
            </div>
        </div>
    );
};

export default MyBookings;