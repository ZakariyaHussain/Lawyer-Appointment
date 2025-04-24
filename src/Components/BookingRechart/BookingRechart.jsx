import React from 'react';
import { BarChart, Bar, Cell, XAxis, YAxis, CartesianGrid } from 'recharts';

const BookingRechart = ({lawyer}) => {
    const {name, fee} = lawyer;
    console.log(name, fee);
    
    return (
        <div>
            <BarChart
                width={500}
                height={300}
                data={lawyer}
                margin={{
                    top: 20,
                    right: 30,
                    left: 20,
                    bottom: 5,
                }}
            >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey={"name"} />
                <YAxis />
                <Bar dataKey={"fee" }fill="#8884d8" shape={<TriangleBar />} label={{ position: 'top' }}>
                    
                </Bar>
            </BarChart>
        </div>
    );
};

export default BookingRechart;