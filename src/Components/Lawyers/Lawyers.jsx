import React, { useEffect, useState } from 'react';
import LawyersCards from './LawyersCards';

const Lawyers = ({ lawyers }) => {
    //console.log(lawyers.length);
    const [displayCards, setDisplayCards] = useState([]);
    const [showAll, setShowAll] = useState(false);

    useEffect(() => {
        if (showAll) {
            setDisplayCards(lawyers);
        } else {
            setDisplayCards(lawyers.slice(0, 6));
        };

    }, [lawyers, showAll]);

    return (
        <>
            <div className='px-5 mx-auto'>
                <div className='text-center mt-20 space-y-4'>
                    <h2 className='text-4xl font-extrabold text-[#0F0F0F]'>Our Best Lawyers</h2>
                    <p className='text-[#0F0F0F80]'>Our platform connects you with verified, experienced Lawyers across various specialties — all at your convenience. Whether it's a routine <br></br> checkup or urgent consultation, book appointments in minutes and receive quality care you can trust.</p>
                </div>
                {/* Cards */}
                <div className='grid grid-cols-1 md:grid-cols-2 gap-6 mt-8'>
                    {
                        displayCards.map(lawyer => <LawyersCards key={lawyer.id} lawyer={lawyer}></LawyersCards>)
                    }
                </div>

                <div onClick={() => setShowAll(true)} className='text-center mt-8 mb-16'>
                    <button className='btn bg-[#0EA106] text-white text-xl font-bold px-8 py-4 rounded-full'>Show All Lawyers</button>
                </div>
            </div>

        </>
    );
};

export default Lawyers;