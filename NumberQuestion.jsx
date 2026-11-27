// Receives min and max (the allowed range) and profile (to read what was typed)
function NumberQuestion({ title, field, UserUnit, min, max, profile, setProfile, onContinue }) {
    const value = profile[field];   // what the user has typed so far, e.g. profile["height"]

    // Valid = something typed AND inside the range.
    // value !== "" comes first because Number("") is 0, so an empty box
    // would otherwise slip through for any range that includes 0.
    const isValid = value !== "" && Number(value) >= min && Number(value) <= max;

    return (
        <div className="min-h-screen bg-[#f7f7f5] p-5">
            <h1 className="text-2xl font-bold">{title}</h1>
            <input
                type="number"
                value={value}
                className="border border-gray-300 rounded py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder={`Enter your ${field}`}
                onChange={(e) => setProfile((prev) => ({ ...prev, [field]: e.target.value }))}
            />
            <p className="text-gray-500 text-sm mt-2">{UserUnit}</p>

            {/* Hint: only when something is typed and it is out of range */}
            {value !== "" && !isValid && (
                <p className="text-red-500 text-sm mt-1">Enter a number between {min} and {max}</p>
            )}

            {/* disabled={!isValid}: the button cannot be clicked while invalid.
                The className switches between a blue and a grey look. */}
            <button
                disabled={!isValid}
                className={`px-4 py-2 rounded mt-4 text-white ${isValid ? "bg-blue-500" : "bg-zinc-300 cursor-not-allowed"}`}
                onClick={onContinue}
            >
                Continue
            </button>
        </div>
    );
}

export default NumberQuestion;