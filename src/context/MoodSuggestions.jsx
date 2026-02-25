import {useContext, useState, useEffect} from "react";
import {MoodContext} from "../context/MoodContext";
import {moodSuggestions} from "../data/moodSuggestion";
import {moodMeta} from "../data/moodMeta";
import {moodMotion} from "../data/moodMotion";
import { motion, AnimatePresence } from "framer-motion";

function MoodSuggestions(){

    const {selectedMood} = useContext(MoodContext);
    const [show, setShow] = useState(false);

    useEffect(() =>{
        if(selectedMood){
            setShow(false);
            const timer = setTimeout(() => setShow(true), 250);
            return () => clearTimeout(timer);
        }
    }, [selectedMood]);

    if(!selectedMood) return null;

    const suggestion = moodSuggestions[selectedMood] ?? {tips: []};

    const meta = moodMeta[selectedMood] ?? {
        title: "Here for you.",
        subtitle:"Take a small step forward."
    };

    const theme = moodMotion[selectedMood] ?? moodMotion["default"];

    // ⭐ Randomize tips (feels intelligent)
    const tips = [...suggestion.tips]
        .sort(() => 0.5 - Math.random())
        .slice(0,3);

    return (

<AnimatePresence mode="wait">

{show && (

<motion.div
    key={selectedMood}
    initial={{ opacity:0, y:40, scale:0.96 }}
    animate={{ opacity:1, y:0, scale:1 }}
    exit={{ opacity:0, y:-20, scale:0.96 }}
    transition={{ duration:.45, ease:"easeOut"}}

    className={`
        relative mt-12 max-w-md w-full p-8 rounded-[32px]
        bg-gradient-to-br ${theme.gradient}
        backdrop-blur-2xl
        border ${theme.border}
        shadow-[0_25px_80px_rgba(0,0,0,0.55)]
        overflow-hidden
    `}
>

{/* Glow */}
<div
className={`
absolute
top-0
right-0
w-60
h-60
${theme.glow}
rounded-full
blur-[120px]
opacity-70
`}
/>

{/* Title */}
<h3 className="text-xl font-semibold mb-2">
    {meta.title}
</h3>

<p className="text-white/70 mb-6">
    {meta.subtitle}
</p>


{/* Tips */}
<ul className="space-y-3">

<AnimatePresence>

{tips.map((tip, i) => (

<motion.li
    key={tip}
    initial={{opacity:0, x:-20}}
    animate={{opacity:1, x:0}}
    transition={{delay: i * 0.08}}

    className="
    bg-white/5
    border border-white/10
    rounded-xl
    px-4 py-3
    hover:bg-white/10
    hover:scale-[1.02]
    transition
    cursor-default
    "
>
✨ {tip}

</motion.li>

))}

</AnimatePresence>

</ul>

</motion.div>

)}

</AnimatePresence>
);
}

export default MoodSuggestions;
