import OnboardingLayout from "./OnboardingLayout";

function SexQuestion({ profile, setProfile, onContinue }) {
  return (
    <OnboardingLayout
      title="Choose your sex"
      subtitle="This helps personalize your experience."
      canContinue={profile.gender !== ""}
      onContinue={onContinue}
    >
      <button className="bg-blue-500 text-white px-4 py-2 rounded" onClick={() => setProfile((prev) => ({ ...prev, gender: "male" }))}>
        Male
      </button>
      <button className="bg-pink-500 text-white px-4 py-2 rounded ml-2" onClick={() => setProfile((prev) => ({ ...prev, gender: "female" }))}>
        Female
      </button>
    </OnboardingLayout>
  );
}

export default SexQuestion;