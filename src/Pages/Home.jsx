import React from 'react';
import { useLoaderData } from 'react-router';
import Lawyers from '../Components/Lawyers/Lawyers';
import Services from '../Components/Services/Services';

const Home = () => {
    const data = useLoaderData();
    //console.log(data);
    return (
        <>
            <Lawyers lawyers = {data}></Lawyers>
            <Services></Services>
        </>
    );
};

export default Home;