import CalorieRing from "./CalorieRing";
import MealSection from "./MealSection";



function TodayScreen({ caloriesEaten, calorieGoal, proteins, carbs, fats, foods, openModal, deleteFood }) {
    return (
        <div>
            {/* 1. CALORIE RING */}
            <CalorieRing caloriesEaten={caloriesEaten} calorieGoal={calorieGoal} />
            {/* 2. MACROS BAR */}
            <div className="max-w-sm mx-auto mt-4 p-4 rounded-2xl bg-zinc-900 text-white grid grid-cols-3 text-center">
  <div>
    {/* small grey label on top */}
    <p className="text-[11px] uppercase tracking-wide text-zinc-400">Protein</p>
    {/* the number below */}
    <p className="text-sm font-semibold">{proteins}g</p>
  </div>
  <div>
    <p className="text-[11px] uppercase tracking-wide text-zinc-400">Carbs</p>
    <p className="text-sm font-semibold">{carbs}g</p>
  </div>
  <div>
    <p className="text-[11px] uppercase tracking-wide text-zinc-400">Fat</p>
    <p className="text-sm font-semibold">{fats}g</p>
  </div>
</div>
            {/* 3. FOODS LIST */}
            <div>
                <MealSection MealType="breakfast" foods={foods} onOpenModal={openModal} onDeleteFood={deleteFood} />
                <MealSection MealType="lunch" foods={foods} onOpenModal={openModal} onDeleteFood={deleteFood} />
                <MealSection MealType="dinner" foods={foods} onOpenModal={openModal} onDeleteFood={deleteFood} />
                <MealSection MealType="snack" foods={foods} onOpenModal={openModal} onDeleteFood={deleteFood} />
            </div>
        </div>

    )


}

export default TodayScreen;