function WorkoutsQuestion({ profile, setProfile, onContinue }) {
    return (
        <div className="min-h-screen bg-[#f7f7f5] p-5">
            <h1 className="text-2xl font-bold">
                How Often Do You Workout per week?
            </h1>
            <button className="bg-blue-500 text-white px-4 py-2 rounded" onClick={() => setProfile((prev) => ({ ...prev, activity: "light" }))}>
                0 - 2 
                workout once or twice a week
            </button>
            <button className="bg-green-500 text-white px-4 py-2 rounded ml-2" onClick={() => setProfile((prev) => ({ ...prev, activity: "moderate" }))}>
                3 - 5
                A few workouts per week
            </button>
            <button className="bg-yellow-500 text-white px-4 py-2 rounded ml-2" onClick={() => setProfile((prev) => ({ ...prev, activity: "veryActive" }))}>
                6+
                Workouts almost every day
            </button>
            <button
    disabled={profile.activity === ""}
    className={`block mt-6 text-white px-4 py-2 rounded ${profile.gender === "" ? "bg-zinc-300 cursor-not-allowed" : "bg-zinc-900"}`}
    onClick={onContinue}
>
    Continue
</button>
        </div>
    );
}

export default WorkoutsQuestion;