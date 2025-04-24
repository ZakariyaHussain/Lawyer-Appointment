
import { toast } from "react-toastify";



const addStoredLawyer = () => {
    const storedLawyerSTR = localStorage.getItem("bookAppointment");
    if(storedLawyerSTR){
        const storedLawyerData = JSON.parse(storedLawyerSTR);
        return storedLawyerData;
        
    }else{
        return [];
    }
}

const addToStoredDB = (lawyer, navigate ) => {
    const storedLawyerData = addStoredLawyer();
    if(storedLawyerData.includes(lawyer.id)){

        toast.error(`Already exist appointment with ${lawyer.name}`);
        
        
    }else{
        storedLawyerData.push(lawyer.id);
        const data = JSON.stringify(storedLawyerData);
        localStorage.setItem("bookAppointment", data);

        toast.success(`Success your appointment with ${lawyer.name}`);
        
        navigate ("/myBookings");
        

    }
}
export {addToStoredDB};


// export const removeToStore = (id) =>{
//     const storedLawyerData = addStoredLawyer();
//     const remainingLawyerData = storedLawyerData.filter(lawyer =>lawyer.id !== id);
//     localStorage.setItem("bookAppointment", JSON.stringify(remainingLawyerData));
//     console.log(remainingLawyerData);
// }