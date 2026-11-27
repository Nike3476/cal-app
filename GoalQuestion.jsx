function GoalQuestion({ profile, setProfile, onContinue }) {
    return (
        <div className="min-h-screen bg-[#f7f7f5] p-5">
            <h1 className="text-2xl font-bold">
                What is your goal?
            </h1>
            <button className="bg-blue-500 text-white px-4 py-2 rounded" onClick={() => setProfile((prev) => ({ ...prev, goal: "lose" }))}>
                Lose weight
            </button>   
            <button className="bg-green-500 text-white px-4 py-2 rounded ml-2" onClick={() => setProfile((prev) => ({ ...prev, goal: "maintain" }))}>
                Maintain
            </button>           
            <button className="bg-yellow-500 text-white px-4 py-2 rounded ml-2" onClick={() => setProfile((prev) => ({ ...prev, goal: "gain" }))}>
                Gain weight
            </button>
            <button
    disabled={profile.goal === ""}
    className={`block mt-6 text-white px-4 py-2 rounded ${profile.gender === "" ? "bg-zinc-300 cursor-not-allowed" : "bg-zinc-900"}`}
    onClick={onContinue}
>
    Continue
</button>
        </div>
    );
}

export default GoalQuestion;