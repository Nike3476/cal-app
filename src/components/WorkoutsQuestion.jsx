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
      <div className="flex flex-col gap-3">
  <button
    onClick={() => setProfile((prev) => ({ ...prev, activity: "light" }))}
    className={`flex items-center justify-between w-full h-16 px-5 rounded-2xl bg-white border-2 font-medium text-left ${
      profile.activity === "light" ? "border-zinc-900" : "border-zinc-200"
    }`}
  >
    <span>
      0–2 workouts
      <span className="block text-sm font-normal text-zinc-500">Lightly Active</span>
    </span>
    <span
      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
        profile.activity === "light" ? "border-zinc-900" : "border-zinc-300"
      }`}
    >
      {profile.activity === "light" && <span className="w-2.5 h-2.5 rounded-full bg-zinc-900"></span>}
    </span>
  </button>

  <button
    onClick={() => setProfile((prev) => ({ ...prev, activity: "moderate" }))}
    className={`flex items-center justify-between w-full h-16 px-5 rounded-2xl bg-white border-2 font-medium text-left ${
      profile.activity === "moderate" ? "border-zinc-900" : "border-zinc-200"
    }`}
  >
    <span>
      3–5 workouts
      <span className="block text-sm font-normal text-zinc-500">Moderately Active</span>
    </span>
    <span
      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
        profile.activity === "moderate" ? "border-zinc-900" : "border-zinc-300"
      }`}
    >
      {profile.activity === "moderate" && <span className="w-2.5 h-2.5 rounded-full bg-zinc-900"></span>}
    </span>
  </button>

  <button
    onClick={() => setProfile((prev) => ({ ...prev, activity: "veryActive" }))}
    className={`flex items-center justify-between w-full h-16 px-5 rounded-2xl bg-white border-2 font-medium text-left ${
      profile.activity === "veryActive" ? "border-zinc-900" : "border-zinc-200"
    }`}
  >
    <span>
      6+ workouts
      <span className="block text-sm font-normal text-zinc-500">Very Active</span>
    </span>
    <span
      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
        profile.activity === "veryActive" ? "border-zinc-900" : "border-zinc-300"
      }`}
    >
      {profile.activity === "veryActive" && <span className="w-2.5 h-2.5 rounded-full bg-zinc-900"></span>}
    </span>
  </button>
</div>
    </OnboardingLayout>
  );
}

export default WorkoutsQuestion;