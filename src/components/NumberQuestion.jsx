import OnboardingLayout from "./OnboardingLayout";

function NumberQuestion({ title, field, UserUnit, min, max, profile, setProfile, onContinue, progress, onBack }) {
  const value = profile[field];
  const isValid = value !== "" && Number(value) >= min && Number(value) <= max;

  return (
    <OnboardingLayout
      onBack={onBack}

      progress={progress}

      title={title}
      subtitle="This will be taken into account when calculating your daily nutrition goals."
      canContinue={isValid}
      onContinue={onContinue}
    >
      <input
        type="number"
        value={value}
        className="border border-gray-300 rounded py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
        placeholder={`Enter your ${field}`}
        onChange={(e) => setProfile((prev) => ({ ...prev, [field]: e.target.value }))}
      />
      <p className="text-gray-500 text-sm mt-2">{UserUnit}</p>

      {value !== "" && !isValid && (
        <p className="text-red-500 text-sm mt-1">Enter a number between {min} and {max}</p>
      )}
    </OnboardingLayout>
  );
}

export default NumberQuestion;