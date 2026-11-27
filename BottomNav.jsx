// SHOPPING LIST: 2 props
// activeScreen -> which screen is showing right now (to highlight its button)
// onChange     -> request slip: calling it tells App to switch screens
function BottomNav({ activeScreen, onChange }) {
  return (
    // fixed bottom-0 inset-x-0 -> pinned to the bottom edge, full width
    // z-40                     -> above the page, below the modals (they use z-50)
    // bg-white border-t        -> white bar with a thin line on top
    <nav className="fixed bottom-0 inset-x-0 z-40 bg-white border-t border-zinc-200">

      {/* max-w-sm mx-auto -> same width as your cards, centred */}
      {/* flex             -> puts the three buttons side by side */}
      <div className="max-w-sm mx-auto flex">

        {/* TODAY */}
        {/* flex-1  -> each button takes an equal share of the width */}
        {/* py-4    -> height of the tap area */}
        {/* The template string picks the style: dark and bold if this
            screen is active, light grey if not. */}
        <button
          onClick={() => onChange("today")}
          className={`flex-1 py-4 text-xs font-medium transition ${
            activeScreen === "today" ? "text-zinc-900 font-semibold" : "text-zinc-400"
          }`}
        >
          Today
        </button>

        {/* SCAN: same button, three things changed (onChange name, the check, the label) */}
        <button
          onClick={() => onChange("scan")}
          className={`flex-1 py-4 text-xs font-medium transition ${
            activeScreen === "scan" ? "text-zinc-900 font-semibold" : "text-zinc-400"
          }`}
        >
          Scan
        </button>

        {/* PROFILE */}
        <button
          onClick={() => onChange("profile")}
          className={`flex-1 py-4 text-xs font-medium transition ${
            activeScreen === "profile" ? "text-zinc-900 font-semibold" : "text-zinc-400"
          }`}
        >
          Profile
        </button>

      </div>
    </nav>
  )
}

export default BottomNav