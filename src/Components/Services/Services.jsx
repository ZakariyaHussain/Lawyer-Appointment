import React from 'react';
import { FcBusinessman } from "react-icons/fc";
import { TbStarsFilled } from "react-icons/tb";
import { GiInjustice } from "react-icons/gi";
import { MdGroups } from "react-icons/md";
import CountUp from 'react-countup';

const Services = () => {
    return (
        <div className='px-5 mb-16 mx-auto'>
            <div className='text-center mt-20 mb-6 space-y-4'>
                <h2 className='text-4xl font-extrabold text-[#0F0F0F]'>We Provide Best Law Services</h2>
                <p className='text-[#0F0F0F80]'>Our platform connects you with verified, experienced Lawyers across various specialities — all at your convenience.</p>
            </div>

            {/* Cards */}
            <div className='grid md:grid-cols-2 lg:grid-cols-4 gap-6'>
                {/* Card-1 */}
                <div className="bg-[#0F0F0F05] p-10 rounded-2xl border border-[#0F0F0F15] space-y-4">
                    <FcBusinessman size={48} />
                    <h2 className="text-[#0F0F0F] text-5xl font-extrabold">
                        <CountUp start={0}
                        end={199}
                        duration={10}/>+</h2>
                    <p className="text-[#0F0F0F60] text-xl font-medium">Total Lawyers</p>
                </div>

                {/* Card-2 */}
                <div className="bg-[#0F0F0F05] p-10 rounded-2xl border border-[#0F0F0F15] space-y-4">
                    <div className=' text-[yellow]'><TbStarsFilled size={48} /></div>
                    <h2 className="text-[#0F0F0F] text-5xl font-extrabold">
                        <CountUp start={0}
                        end={467}
                        duration={10}/>+</h2>
                    <p className="text-[#0F0F0F60] text-xl font-medium">Total Reviews</p>
                </div>

                {/* Card-3 */}
                <div className="bg-[#0F0F0F05] p-10 rounded-2xl border border-[#0F0F0F15] space-y-4">
                    <div className=' text-[yellow]'><GiInjustice size={48} /></div>
                    <h2 className="text-[#0F0F0F] text-5xl font-extrabold">
                        <CountUp start={0}
                        end={1900}
                        duration={10}/>+</h2>
                    <p className="text-[#0F0F0F60] text-xl font-medium">Cases Initiated</p>
                </div>

                {/* Card-4 */}
                <div className="bg-[#0F0F0F05] p-10 rounded-2xl border border-[#0F0F0F15] space-y-4">
                    <div className=' text-[#ffff00a2]'><MdGroups size={48} /></div>
                    <h2 className="text-[#0F0F0F] text-5xl font-extrabold">
                        <CountUp start={0}
                        end={300}
                        duration={10}/>+</h2>
                    <p className="text-[#0F0F0F60] text-xl font-medium">Total Stuffs</p>
                </div>
            </div>
        </div>
    );
};

export default Services;