import OnboardingLayout from "./OnboardingLayout";

function GoalQuestion({ profile, setProfile, onContinue, progress, onBack }) {
  return (
    <OnboardingLayout
      title="What is your goal?"
      subtitle="This helps us set your daily calories."
      canContinue={profile.goal !== ""}
      onContinue={onContinue}
      progress={progress}
      onBack={onBack}
    >
      <button className="bg-blue-500 text-white px-4 py-2 rounded" onClick={() => setProfile((prev) => ({ ...prev, goal: "lose" }))}>
        Lose weight
      </button>
      <button className="bg-green-500 text-white px-4 py-2 rounded ml-2" onClick={() => setProfile((prev) => ({ ...prev, goal: "maintain" }))}>
        Maintain
      </button>
      <button className="bg-yellow-500 text-white px-4 py-2 rounded ml-2" onClick={() => setProfile((prev) => ({ ...prev, goal: "gain" }))}>
        Gain weight
      </button>
    </OnboardingLayout>
  );
}

export default GoalQuestion;