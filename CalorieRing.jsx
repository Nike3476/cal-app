
function CalorieRing({caloriesEaten, calorieGoal}) {
  const percentage = calorieGoal > 0 ? Math.min(caloriesEaten / calorieGoal, 1) : 0;
    const isOverGoal = caloriesEaten > calorieGoal;
    // How many calories are left. Math.max(..., 0) stops it going negative.
const remaining = Math.max(calorieGoal - caloriesEaten, 0);

// Progress as a whole number, e.g. 0.8 -> 80.
// `percentage` is already capped at 1, so this never goes above 100.
const progress = Math.round(percentage * 100);



    return (
  // Outer card. I removed `flex items-center gap-5` here because the card now
  // has two rows stacked (ring row, then boxes row) instead of one row.
  <div className="max-w-sm mx-auto mt-6 p-5 rounded-2xl border border-zinc-100 bg-white shadow-sm">

    {/* ROW 1: ring on the left, text on the right (your old layout) */}
    <div className="flex items-center gap-5">
      <svg width="150" height="150">
        <circle cx="75" cy="75" r="60" stroke="#e5e5e5" strokeWidth="10" fill="none" />
        <circle
          cx="75" cy="75" r="60"
          stroke={isOverGoal ? "#ef4444" : "#18181b"}
          strokeWidth="10" fill="none"
          strokeDasharray={2 * Math.PI * 60}
          strokeDashoffset={2 * Math.PI * 60 * (1 - percentage)}
        />
      </svg>
      <p className="text-sm font-medium text-zinc-600">
        {caloriesEaten} / {calorieGoal} cal
      </p>
    </div>

    {/* ROW 2: the two new boxes */}
    {/* grid grid-cols-2 -> two equal columns side by side */}
    {/* gap-3 mt-4       -> space between the boxes, and space above them */}
    <div className="grid grid-cols-2 gap-3 mt-4">

      {/* Box 1: Remaining */}
      <div className="rounded-xl bg-zinc-50 p-3">
        {/* small grey label on top */}
        <p className="text-[11px] font-medium uppercase tracking-wide text-zinc-500">Remaining</p>
        {/* big number below */}
        <p className="text-lg font-semibold text-zinc-900">{remaining}</p>
      </div>

      {/* Box 2: Progress % */}
      <div className="rounded-xl bg-zinc-50 p-3">
        <p className="text-[11px] font-medium uppercase tracking-wide text-zinc-500">Progress</p>
        {/* turns red when over goal, same as the ring */}
        <p className={`text-lg font-semibold ${isOverGoal ? "text-red-500" : "text-zinc-900"}`}>
          {progress}%
        </p>
      </div>

    </div>
  </div>
);
}

export default CalorieRing