import OnboardingLayout from "./OnboardingLayout";

function WorkoutsQuestion({ profile, setProfile, onContinue, progress, onBack }) {
  return (
    <OnboardingLayout
      title="How often do you workout per week?"
      subtitle="This helps us estimate how many calories you burn."
      canContinue={profile.activity !== ""}
      onContinue={onContinue}
      progress={progress}
      onBack={onBack}
    >
      <button className="bg-blue-500 text-white px-4 py-2 rounded" onClick={() => setProfile((prev) => ({ ...prev, activity: "light" }))}>
        0–2 workouts · Lightly Active
      </button>
      <button className="bg-green-500 text-white px-4 py-2 rounded ml-2" onClick={() => setProfile((prev) => ({ ...prev, activity: "moderate" }))}>
        3–5 workouts · Moderately Active
      </button>
      <button className="bg-yellow-500 text-white px-4 py-2 rounded ml-2" onClick={() => setProfile((prev) => ({ ...prev, activity: "veryActive" }))}>
        6+ workouts · Very Active
      </button>
    </OnboardingLayout>
  );
}

export default WorkoutsQuestion;