const FLOOR = 1500; // safe minimum, lose never goes below this unless maintain is already lower

const ACTIVITY = {
    sedentary: 1.2, // sit most day
    light: 1.375, // light walk
    moderate: 1.55, // exercise few times week
    active: 1.725, // exercise many times week
    veryActive: 1.9, // very active every day
}

function getGoalAdjustment(goal) {
    if (goal === "lose") {
        return -500 // eat 500 less to lose
    }
    if (goal === "gain") {
        return 500 // eat 500 more to gain
    }
    else return 0 // maintain, eat same
}

function calculateBMR({ age, height, weight, gender, }) {
    // BMR = calories you burn just lying still
    // takes one backpack {age,height,weight,gender}
    const bmr = gender === "male"
        ? 10 * weight + 6.25 * height - 5 * age + 5 // male formula
        : 10 * weight + 6.25 * height - 5 * age - 161; // female formula
    return bmr; // give BMR back
}

export function calculateGoal(profile) {
    // main boss function, takes one backpack profile {age,height,weight,gender,activity,goal}
    const bmr = calculateBMR(profile); // get BMR number

    const multiplier = ACTIVITY[profile.activity] // get multiplier from map, like 1.2 for sedentary
    const tdee = bmr * multiplier; // TDEE = total burn with movement

    const adjustment = getGoalAdjustment(profile.goal); // get -500, 0, or 500

    const goalCalories = tdee + adjustment; // goal before safe floor

    let final; // box we will fill, let because it will change

    if (profile.goal === "lose") {
        // Math.min(FLOOR, tdee) = smaller of 1500 and tdee, so small person with tdee 1359 keeps 1359
        // Math.max(goalCalories, ...) = bigger of goal and that small number, so lose never goes below safe
        final = Math.max(goalCalories, Math.min(FLOOR, tdee));
    }
        else final = goalCalories; // maintain or gain, no floor

    return Math.round(final); // Math.round = round to nearest whole number like 2166.3 -> 2166
        
}