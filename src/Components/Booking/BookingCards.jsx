import React from 'react';
import { removeToStore } from '../../Utility/AddToDB';

const BookingCards = ({lawyer, deletable}) => {
    const {id, name} = lawyer || {};
    console.log(name);

    const handleCancelBooking = (id) =>{
        removeToStore(id);
    }
    return (
        <div>
            <h2>Name: {lawyer.name}</h2>

            {deletable && <button onClick={()=>handleCancelBooking(id)}>Cancel Booking</button>}

        </div>
    );
};

export default BookingCards;