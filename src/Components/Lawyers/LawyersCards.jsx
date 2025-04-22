import React from 'react';
import { Link } from 'react-router';

const LawyersCards = ({ lawyer }) => {
    console.log(lawyer);
    const {image, name, specialty, experience, license_number} = lawyer;
    
    return (
        <>
            
            <div className="card card-side bg-base-100 shadow-sm border border-[#0F0F0F15] rounded-2xl p-6">
                    <figure className='max-w-1/3 rounded-2xl'>
                        <img
                            src={image}
                            alt="Movie" />
                    </figure>
                    <div className="card-body">
                        <div className=''>
                            <p className='btn  bg-[#09982F10] text-[#09982F] rounded-full px-4 py-1 mx-2'>Available</p>
                            <p className='btn  bg-[#176AE510] text-[#176AE5] rounded-full px-4 py-1 mx-2'>{experience} experience</p>
                        </div>
                        <h2 className="text-[#0F0F0F] text-2xl font-extrabold">{name}</h2>
                        <p className='text-[#0F0F0F60] text-[18px] font-medium'>{specialty}</p>
                        <p className='text-[#0F0F0F60] text-[16px] font-medium'>{license_number}</p>
                        <div className="card-actions">
                            <Link><button className="btn w-full text-[#176AE5] font-bold py-2 rounded-full">View Details</button></Link>
                        </div>
                    </div>
                </div>
        </>
    );
};

export default LawyersCards;

