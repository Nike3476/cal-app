

// Shopping list: 3 props
// calorieGoal    -> to display the current goal
// setCalorieGoal -> handed to the calculator
// onEditGoal     -> request slip: asks App to open the Edit Goal modal
function ProfileScreen({ calorieGoal, setCalorieGoal, onEditGoal }) {
  return (
    // Fragment: returns several elements without adding an extra div to the page
    <>

      {/* GOAL SUMMARY CARD */}
      {/* max-w-sm mx-auto -> same width as your other cards, centred */}
      {/* mt-6 p-5        -> space above, padding inside */}
      {/* rounded-2xl border border-zinc-100 bg-white shadow-sm -> the card look */}
      <div className="max-w-sm mx-auto mt-6 p-5 rounded-2xl border border-zinc-100 bg-white shadow-sm">
        {/* small grey label: uppercase + tracking-wide gives spaced capitals */}
        <p className="text-[11px] font-medium uppercase tracking-wide text-zinc-500">
          Daily goal
        </p>
        {/* big number */}
        <p className="text-2xl font-bold text-zinc-900">{calorieGoal} cal</p>
      </div>

      {/* EDIT GOAL BUTTON: in its own wrapper so it lines up with the cards */}
      <div className="max-w-sm mx-auto mt-3">
        <button
          onClick={onEditGoal}
          className="h-9 px-4 rounded-full border border-zinc-300 bg-white text-xs font-medium text-zinc-700 hover:bg-zinc-50 transition"
        >
          Edit Goal
        </button>
      </div>

    </>
  );
}

export default ProfileScreen;