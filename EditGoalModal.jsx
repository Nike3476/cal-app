import { useState } from "react";

function EditGoalModal({ currentGoal, onUpdateGoal, onClose }) {
  const [newGoal, setNewGoal] = useState(currentGoal);

  return (
  // OUTER div = the overlay (the "picture frame")
  // fixed inset-0   -> pinned to the screen, stretched to all four edges
  // z-50            -> sits on top of everything else
  // flex items-center justify-center -> puts the card in the middle
  // bg-black/50     -> black at 50% see-through = the dimmed page behind
  // backdrop-blur-sm -> slightly blurs the page behind
  // p-4             -> keeps the card off the screen edges on small phones
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">

    {/* INNER div = your old card (the "picture") */}
    {/* w-full max-w-sm -> full width, but never wider than the max */}
    {/* I removed mt-4 and mx-auto: the overlay does the centring now */}
    <div className="w-full max-w-sm p-5 rounded-2xl bg-white shadow-lg flex items-center gap-3">
      <button onClick={onClose}>×</button>
      <input
        type="number"
        value={newGoal}
        onChange={e => setNewGoal(e.target.value)}
        className="flex-1 h-11 rounded-xl border border-zinc-200 px-3 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-zinc-900"
      />
      <button
        onClick={() => { onUpdateGoal(Number(newGoal)); onClose(); }}
        className="h-11 px-5 rounded-full bg-zinc-900 text-white text-sm font-medium hover:bg-black transition"
      >
        Save
      </button>
    </div>

  </div> // <- the NEW closing tag for the overlay
);
}

export default EditGoalModal;