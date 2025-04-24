import React from 'react';
import { useLoaderData, useNavigate, useParams } from 'react-router';
import { addToStoredDB } from '../Utility/AddToDB';
import { Link } from 'react-router';
import MyBookings from './MyBookings';
import { ToastContainer } from 'react-toastify';

const LawyerDetails = () => {
    const data = useLoaderData();
    const { id } = useParams();
    const lawyer = data.find(lawyers => lawyers.id === parseInt(id));
    const { image, name, specialty, experience, license_number, availability, fee } = lawyer;
    const navigate = useNavigate();
   
    const handleBookAppointment = (lawyer) => {
       
        addToStoredDB(lawyer, navigate);
        
    }
    return (
        <>
            <div className='px-[20px] mx-auto'>
                <div className='bg-[#0F0F0F05] text-center rounded-2xl p-18 mt-20 space-y-4'>
                    <h2 className='text-4xl font-extrabold text-[#0F0F0F]'>Lawyer’s Profile Details</h2>
                    <p className='text-[#0F0F0F80]'>Experienced lawyer dedicated to providing expert legal solutions with integrity and professionalism. Specializing in civil, corporate, and criminal law, I offer personalized legal representation to protect your rights and achieve the best outcomes. Trusted counsel for individuals and businesses alike.</p>
                </div>

                {/* Details Card */}
                <div className="card card-side items-center gap-6 bg-base-100 shadow-sm border border-[#0F0F0F15] rounded-2xl p-6 my-8">
                    <figure className='max-w-1/3 rounded-2xl'>
                        <img
                            src={image}
                            alt="Movie" />
                    </figure>
                    <div className="space-y-6">
                        <p className='max-w-fit bg-[#176AE510] text-[#176AE5] rounded-full px-4 py-2'>{experience} experience</p>
                        <h2 className="text-[#141414] text-3xl font-extrabold">{name}</h2>
                        <p className='text-[#0F0F0F60] text-[16px] font-medium'>Expertise: {specialty}</p>
                        <p className='text-[#14141460] text-[16px] font-medium'>License No: {license_number}</p>
                        <p className='text-[#14141470] text-[16px] font-bold'>Availability: {availability}</p>
                        <p className='text-[#14141470] text-[16px] font-bold'>Consultation Fee: {fee}</p>
                    </div>
                </div>

                {/* Book Now */}
                <div className='border border-[#0F0F0F15] rounded-2xl p-6 space-y-6 mb-10'>
                    <h2 className='text-center text-2xl font-bold text-[#141414]'>Book an Appointment</h2>
                    <div className='flex justify-between'>
                        <p className='text-[#141414] text-[18px] font-bold'>Availability</p>
                        <p className='max-w-fit bg-[#09982F20] text-[#09982F] font-medium rounded-full px-4 py-2'>Lawyer Availability Today</p>
                    </div>
                    <button onClick={() =>handleBookAppointment(lawyer)} className='w-full cursor-pointer bg-[#0EA106] text-white rounded-full px-5 py-3.5'>Book Appointment Now</button>
                </div>
            </div>
            <ToastContainer></ToastContainer>

        </>
    );
};

export default LawyerDetails;