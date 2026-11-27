
function MealSection({ MealType, foods, onOpenModal, onDeleteFood }) {
  // Filter ONCE and save the result.
  // mealFoods = only the foods that belong to this meal (e.g. just breakfast).
  const mealFoods = foods.filter(food => food.category === MealType);

  return (
    <div className="max-w-sm mx-auto mt-4 rounded-2xl border border-zinc-100 bg-white shadow-sm overflow-hidden">

      {/* Header row: meal name + Add button (unchanged) */}
      <div className="flex items-center justify-between px-4 py-3">
        <h3 className="text-[15px] font-semibold capitalize">{MealType}</h3>
        <button
          onClick={() => onOpenModal(MealType)}
          className="h-8 px-3 rounded-full bg-zinc-900 text-white text-xs font-medium hover:bg-black transition"
        >
          Add
        </button>
      </div>

      {/* If the meal has no foods, show the empty message.
          Otherwise, show the list. This is a ternary: condition ? A : B */}
      {mealFoods.length === 0 ? (

        // Empty state: a dashed box, like the reference design.
        // mx-4 mb-4 -> keeps it off the card edges
        // border-dashed -> the dashed outline
        <div className="mx-4 mb-4 rounded-xl border border-dashed border-zinc-300 bg-zinc-50 py-4 text-center text-sm text-zinc-500">
          No foods yet — tap Add
        </div>

      ) : (

        // The list. Same as before, but we map over mealFoods now.
        mealFoods.map((food, index) => (
          <div key={index} className="flex items-center justify-between px-4 py-2 border-t border-zinc-50">
            <p className="text-sm">{food.name}</p>
            <span className="text-sm font-semibold">{food.calories} cal</span>
            <button onClick={() => onDeleteFood(food.id)} className="text-red-500 hover:text-red-700">
              Delete
            </button>
          </div>
        ))

      )}
    </div>
  );
}

export default MealSection