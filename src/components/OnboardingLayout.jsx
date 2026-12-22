function OnboardingLayout({ title, subtitle, canContinue, onContinue, children, progress, onBack }) {
  return (
    <div className="min-h-screen bg-[#f7f7f5] p-5 flex flex-col">

      <div className="flex items-center gap-3 mb-4">
        <button
  onClick={onBack}
  className={`w-10 h-10 shrink-0 rounded-full bg-white border border-zinc-200 flex items-center justify-center text-lg ${onBack ? "" : "invisible"}`}
>
          ←
        </button>
        <div className="flex-1 h-2 bg-zinc-300 rounded-full overflow-hidden">
          <div className="h-full bg-zinc-900" style={{ width: `${progress}%` }}></div>
        </div>
      </div>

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