import { useContext } from "react";
import { MoodContext } from "../context/MoodContext";
import Navbar from '../components/Navbar';
import MoodSelector from '../components/MoodSelector';
import MoodSuggestions from "../context/MoodSuggestions";
function Dashboard() {
    const { selectedMood, moodThemes } = useContext(MoodContext);

    return (
          
    // <div className="min-h-screen bg-gradient-to-br from-[#0f172a] via-[#020617] to-black text-white">
    <div className="relative min-h-screen overflow-x-hidden bg-[#020617] text-white">
        {/* Auroro blobs */}
        <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-purple-600/30 rounded-full blur-[160px] animate-pulse"></div>
        <div className="absolute top-40 -right-40 w-[500px] h-[500px] bg-pink-600/30 rounded-full blur-[160px] animate-pulse"></div>
        <div className="absolute bottom-0 left-1/3 w-[500px] h-[500px] bg-blue-600/30 rounded-full blur-[160px] animate-pluse"></div>
         <Navbar />
           {/* <div className={`
            min-h-screen
            text-white
            transition-all duration-700 ease-in-out
            ${selectedMood ? moodThemes[selectedMood] : 
            "bg-gradient-to-br from-[#0f172a] via-[#020617] to-black"}
            `}> */}
        <div className="flex flex-col items-center pt-24 gap-6">
            <MoodSelector />
            <MoodSuggestions/>
        </div>
        {/* </div> */}
     </div>
    );
}
export default Dashboard;
