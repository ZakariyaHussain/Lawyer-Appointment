import React from 'react';
import { useLoaderData } from 'react-router';
import BookingCards from '../Components/Booking/BookingCards';

const MyBookings = () => {

    // const data = useLoaderData();

    return (
        <div>
            <div className='bg-[#0F0F0F05] text-center rounded-2xl p-18 mt-20 space-y-4'>
                <h2 className='text-4xl font-extrabold text-[#0F0F0F]'>My Today Appointments</h2>
                <p className='text-[#0F0F0F80]'>Our platform connects you with verified, experienced Lawyers across various specialties — all at your convenience.</p>
            </div>
            {/* <BookingCards lawyers = {data}></BookingCards> */}
            {/* {
                data.map(lawyer => <BookingCards lawyer = {lawyer}></BookingCards>)
            } */}
        </div>
    );
};

export default MyBookings;