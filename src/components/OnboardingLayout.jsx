
function OnboardingLayout({ title, subtitle, canContinue, onContinue, children }) {
  return (
    <div className="min-h-screen bg-[#f7f7f5] p-5 flex flex-col">

      <h1 className="text-3xl font-bold">{title}</h1>
      <p className="text-zinc-500 mt-2">{subtitle}</p>

      <div className="flex-1 mt-8">
        {children}
      </div>

      <button
        disabled={!canContinue}
        onClick={onContinue}
        className={`w-full h-12 rounded-full text-white font-medium ${canContinue ? "bg-zinc-900" : "bg-zinc-300 cursor-not-allowed"}`}
      >
        Continue
      </button>

    </div>
  );
}

export default OnboardingLayout;