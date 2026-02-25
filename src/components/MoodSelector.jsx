import { useContext } from 'react'
import { MoodContext } from "../context/MoodContext";

const emojis = ["😄","😍","😎","😐","😔","😡","🤯"];

function MoodSelector(){

    const { addMood, selectedMood } = useContext(MoodContext);

    return (
        <div className="
            p-10
            rounded-3xl
            backdrop-blur-2xl
            bg-white/5
            border border-white/10
            shadow-[0_8px_32px_rgba(0,0,0,0.6)]
            max-w-2xl
            mx-auto
        ">
            <h2 className="text-xl mb-6 text-center font-semibold">
                How's your vibe today?
            </h2>

            <div className="flex gap-4 text-3xl justify-center flex-wrap animate-[fadeIn_0.6s_ease]">
                {emojis.map((emoji) => (
                    <span
                        key={emoji}
                        onClick={() => addMood(emoji)}
                        className={`
                            cursor-pointer
                            p-3
                            rounded-full
                            transition-all
                            duration-300
                            hover:scale-125
                            hover:bg-white/10
                            active:scale-95
                            
                            ${selectedMood === emoji 
                                ? "bg-white/20 scale-125 shadow-lg ring-2 ring-cyan-300"
                                : ""
                            }
                        `}
                    >
                        {emoji}
                    </span>
                ))}
            </div>
        </div>
    )
}

export default MoodSelector;
