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

const addToStoredDB = (id, name) => {
    const storedLawyerData = addStoredLawyer();
    if(storedLawyerData.includes(id)){

        toast(`Already exist appointment with ${name}`);
        
    }else{
        storedLawyerData.push(id, name);
        const data = JSON.stringify(storedLawyerData);
        localStorage.setItem("bookAppointment", data);
        toast(`Success your appointment with ${name}`);
        
    }


}
export {addToStoredDB};