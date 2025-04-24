import React, { Suspense } from 'react';
import { useLoaderData } from 'react-router';
import Lawyers from '../Components/Lawyers/Lawyers';
import Services from '../Components/Services/Services';
import Banner from '../Components/Header/Banner';

const Home = () => {
    const data = useLoaderData();
    //console.log(data);
    return (
        <>
            
            <Suspense fallback={<span className="loading loading-spinner loading-lg"></span>}>
                <Banner></Banner>
            </Suspense>
            <Suspense fallback={<span className="loading loading-spinner loading-lg"></span>}>
                <Lawyers lawyers={data}></Lawyers>
            </Suspense>
            <Suspense fallback={<span className="loading loading-spinner loading-lg"></span>}>
                <Services></Services>
            </Suspense>
            
        </>
    );
};

export default Home;