import { useState } from 'react'
import './App.css'
import Header from "./components/Header"
import EditGoalModal from './components/EditGoalModal'
import AddFood from './components/AddFood'
import TodayScreen from './components/TodayScreen'
import ProfileScreen from './components/ProfileScreen'
import BottomNav from './components/BottomNav'
import ScanScreen from './components/ScanScreen'
import SexQuestion from './components/SexQuestion'
import WorkoutsQuestion from './components/WorkoutsQuestion'
import NumberQuestion from './components/NumberQuestion'
import GoalQuestion from './components/GoalQuestion'
import { calculateGoal } from './utils/calculateGoal'

function App() {
  const [calorieGoal, setCalorieGoal] = useState(0);
  const [foods, setFoods] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("");
  const caloriesEaten = foods.reduce((sum, food) => sum + Number(food.calories), 0);
  const totalProtein = foods.reduce((sum, food) => sum + Number(food.protein), 0);
  const totalCarbs = foods.reduce((sum, food) => sum + Number(food.carbs), 0);
  const totalFat = foods.reduce((sum, food) => sum + Number(food.fat), 0);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [activeScreen, setActiveScreen] = useState("today");
  const [profile, setProfile] = useState({
    age: "",
    height: "",
    weight: "",
    gender: "",
    activity: "",
    goal: "",
    targetWeight: ""
  });
  const [step, setStep] = useState(1);                       // which onboarding question is showing
  const [hasOnboarded, setHasOnboarded] = useState(false);   // false = still onboarding

  function handleAddFood(newFood) {
    setFoods([...foods, newFood]);
  }

  function handleDeleteFood(id) {
    setFoods(foods.filter(food => food.id !== id));
  }

  function handleOpenModal(category) {
    setSelectedCategory(category);
    setIsModalOpen(true);
  }

  function handleCloseModal() {
    setIsModalOpen(false);
  }

  function handleCloseEdit() {
    setIsEditOpen(false);
  }

  function handleFinishOnboarding() {
    const goal = calculateGoal(profile);   // 1. turn the answers into a calorie number
    setCalorieGoal(goal);                  // 2. save that number for the whole app
    setHasOnboarded(true);                 // 3. flip the switch: onboarding is over
  }

  function handleBack() {
    if (step > 1) {
      setStep(step - 1);
    }
  }

  const progress = Math.round((step) / 7 * 100); // calculate progress percentage based on current step



  return (
    <div className="min-h-screen bg-zinc-100 pb-24 px-4">

      {/* GATE 1: the questions. "!" means "not", so this group shows
          only while hasOnboarded is false. The <> </> fragment groups
          the seven lines so one condition can guard all of them. */}
      {!hasOnboarded && (
        <>
          {step === 1 && <SexQuestion profile={profile} setProfile={setProfile} onContinue={() => setStep(step + 1)} progress={progress} />}
          {step === 2 && <WorkoutsQuestion profile={profile} setProfile={setProfile} onContinue={() => setStep(step + 1)} progress={progress} onBack={handleBack} />}
          {step === 3 && <NumberQuestion title="What is your height?" field="height" UserUnit="cm" min={60} max={243} profile={profile} setProfile={setProfile} onContinue={() => setStep(step + 1)} progress={progress} onBack={handleBack} />}
          {step === 4 && <NumberQuestion title="What is your weight?" field="weight" UserUnit="kg" min={20} max={360} profile={profile} setProfile={setProfile} onContinue={() => setStep(step + 1)} progress={progress} onBack={handleBack} />}
          {step === 5 && <NumberQuestion title="What is your age?" field="age" UserUnit="years" min={1} max={150} profile={profile} setProfile={setProfile} onContinue={() => setStep(step + 1)} progress={progress} onBack={handleBack} />}
          {/* Step 6: Maintain finishes right away, Lose/Gain go on to step 7 */}
          {step === 6 && <GoalQuestion profile={profile} setProfile={setProfile} onContinue={() => {
            if (profile.goal === "maintain") {
              handleFinishOnboarding();
            } else {
              setStep(step + 1);
            }
          }} />}
          {/* Step 7: the last question, finishing onboarding when answered */}
          {step === 7 && <NumberQuestion title="What is your target weight?" field="targetWeight" UserUnit="kg" min={20} max={360} profile={profile} setProfile={setProfile} onContinue={handleFinishOnboarding} />}
        </>
      )}

      {/* GATE 2: the main app. Shows only once hasOnboarded is true. */}
      {hasOnboarded && (
        <>
          {/* The header says "Today", so it only shows on the Today screen */}
          {activeScreen === "today" && <Header />}

          {/* ONE screen at a time: each line shows only when activeScreen matches */}
          {activeScreen === "today" && (
            <TodayScreen
              caloriesEaten={caloriesEaten}
              calorieGoal={calorieGoal}
              proteins={totalProtein}
              carbs={totalCarbs}
              fats={totalFat}
              foods={foods}
              openModal={handleOpenModal}
              deleteFood={handleDeleteFood}
            />
          )}

          {activeScreen === "scan" && <ScanScreen />}

          {activeScreen === "profile" && (
            <ProfileScreen
              calorieGoal={calorieGoal}
              setCalorieGoal={setCalorieGoal}
              onEditGoal={() => setIsEditOpen(true)}
            />
          )}

          {/* The nav bar: onChange={setActiveScreen} hands over the setter directly */}
          <BottomNav activeScreen={activeScreen} onChange={setActiveScreen} />

          {/* Modals float over any screen */}
          {isEditOpen && (
            <EditGoalModal currentGoal={calorieGoal} onUpdateGoal={setCalorieGoal} onClose={handleCloseEdit} />
          )}
          {isModalOpen && (
            <AddFood selectedCategory={selectedCategory} onAddFood={handleAddFood} onClose={handleCloseModal} />
          )}
        </>
      )}

    </div>
  );
}

export default App