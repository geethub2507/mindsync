function Navbar() {
    return (
        <div className="sticky top-0 z-50 flex justify-between items-center px-10 py-6 backdrop-blur-lg bg-black/30
 border-b border-white/10">
            <h1 className="text-2xl font-bold">Mood Sync</h1>
            <span className="text-sm text-gray-400">
                Track your mood and share it with friends in real-time. Stay connected and understand each other better with Mood Sync.
            </span>
        </div>
    )
}
export default Navbar;
