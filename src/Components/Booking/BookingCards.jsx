import React from 'react';
import BookingRechart from '../BookingRechart/BookingRechart';
import { toast } from 'react-toastify';



const BookingCards = ({ lawyer }) => {
    const { name, specialty, fee } = lawyer || {};
    toast.success(`Success your appointment with ${name}`);
    
    return (
        <>
            {/* rechart */}
            {/* <div>
                <BookingRechart lawyer = {lawyer}></BookingRechart>
            </div> */}
            {/* Cards */}
            <div className='border rounded-2xl p-6'>
                <h2 className='text-[#141414] text-xl font-bold mb-4'>{name}</h2>
                <div className='flex justify-between mb-6'>
                    <h2 className='text-[#14141460] text-[18px] font-medium'>{specialty}</h2>
                    <h2 className='text-[#14141460] text-[18px] font-medium'>Appointment Fee: {fee}</h2>
                </div>
                <button className='w-full cursor-pointer text-xl font-semibold text-red-500 border border-red-500 rounded-full px-5 py-2'>Cancel Appointment</button>

                <button>Cancel Booking</button>
            </div>
            
        </>

    );
};

export default BookingCards;