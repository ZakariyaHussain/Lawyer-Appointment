import React from 'react';
import { useLoaderData } from 'react-router';
import Lawyers from '../Components/Lawyers/Lawyers';

const Home = () => {
    const data = useLoaderData();
    //console.log(data);
    return (
        <>
            
            <Lawyers lawyers = {data}></Lawyers>
        </>
    );
};

export default Home;