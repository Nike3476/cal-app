function SexQuestion({ profile, setProfile, onContinue }) {
    return (
        <div className="min-h-screen bg-[#f7f7f5] p-5">
            <h1 className="text-2xl font-bold">
                Choose Your Sex
            </h1>
            <button className="bg-blue-500 text-white px-4 py-2 rounded" onClick={() => setProfile((prev) => ({ ...prev, gender: "male" }))}>
                Male
            </button>
            <button className="bg-pink-500 text-white px-4 py-2 rounded ml-2" onClick={() => setProfile((prev) => ({ ...prev, gender: "female" }))}>
                Female
            </button>
            <button
    disabled={profile.gender === ""}
    className={`block mt-6 text-white px-4 py-2 rounded ${profile.gender === "" ? "bg-zinc-300 cursor-not-allowed" : "bg-zinc-900"}`}
    onClick={onContinue}
>
    Continue
</button>
        </div>
    );
}

export default SexQuestion;