import { createContext, useState, useEffect} from "react";
export const MoodContext = createContext();

const moodThemes = {
  "😄": "bg-gradient-to-br from-[#0f2027] via-[#203a43] to-[#2c5364]",
  "😍": "bg-gradient-to-br from-[#41295a] to-[#2F0743]",
  "😎": "bg-gradient-to-br from-[#134E5E] to-[#71B280]",
  "😐": "bg-gradient-to-br from-[#232526] to-[#414345]",
  "😔": "bg-gradient-to-br from-[#0f2027] to-[#203a43]",
  "😡": "bg-gradient-to-br from-[#3a1c71] via-[#d76d77] to-[#ffaf7b]",
  "🤯": "bg-gradient-to-br from-[#200122] to-[#6f0000]",
};

export function MoodProvider({children}){
    const [selectedMood, setSelectedMood] = useState(null);
    const [moods, setMoods] = useState(() =>
    {
        const saved = localStorage.getItem("moods");
        return saved ? JSON.parse(saved) : [];
    });

    // Save moods to localStorage whenever they change
    useEffect(() => {
        localStorage.setItem("moods", JSON.stringify(moods));
    }, [moods]);
    // Add new mood
    const addMood = (emoji) =>
    {
        setSelectedMood(emoji);
        const newMood = {
            emoji,
            date: new Date().toLocaleDateString(),
            id:Date.now()
        }
        setMoods(prev => [newMood, ...prev]);
    };
    return (
        <MoodContext.Provider value={{selectedMood,addMood, moodThemes}}>
            {children}
        </MoodContext.Provider>
    );
}