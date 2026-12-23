import OnboardingLayout from "./OnboardingLayout";

function SexQuestion({ profile, setProfile, onContinue, progress, onBack }) {
  return (
    <OnboardingLayout
      title="Choose your sex"
      subtitle="This helps personalize your experience."
      canContinue={profile.gender !== ""}
      onContinue={onContinue}
      progress={progress}
      onBack={onBack}
    >
      <div className="flex flex-col gap-3">
  <button
    onClick={() => setProfile((prev) => ({ ...prev, gender: "male" }))}
    className={`flex items-center justify-between w-full h-16 px-5 rounded-2xl bg-white border-2 font-medium ${
      profile.gender === "male" ? "border-zinc-900" : "border-zinc-200"
    }`}
  >
    Male
    <span
      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
        profile.gender === "male" ? "border-zinc-900" : "border-zinc-300"
      }`}
    >
      {profile.gender === "male" && <span className="w-2.5 h-2.5 rounded-full bg-zinc-900"></span>}
    </span>
  </button>

  <button
    onClick={() => setProfile((prev) => ({ ...prev, gender: "female" }))}
    className={`flex items-center justify-between w-full h-16 px-5 rounded-2xl bg-white border-2 font-medium ${
      profile.gender === "female" ? "border-zinc-900" : "border-zinc-200"
    }`}
  >
    Female
    <span
      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
        profile.gender === "female" ? "border-zinc-900" : "border-zinc-300"
      }`}
    >
      {profile.gender === "female" && <span className="w-2.5 h-2.5 rounded-full bg-zinc-900"></span>}
    </span>
  </button>
</div>
    </OnboardingLayout>
  );
}

export default SexQuestion;