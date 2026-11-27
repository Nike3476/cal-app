import { useState } from "react"

function AddFood({ selectedCategory, onAddFood, onClose }) {
  const [name, setName] = useState("");
  const [calories, setCalories] = useState(0);
  const [protein, setProtein] = useState("");
  const [carbs, setCarbs] = useState("");
  const [fat, setFat] = useState("");
  const [weight, setWeight] = useState(0);
  const [activeTab, setActiveTab] = useState("scan");



  function handleSave() {
    if (!isValid) return;
    // id: Date.now() gives every food its own unique number (used for delete)
    const newFood = { id: Date.now(), name, calories, protein, carbs, fat, weight, category: selectedCategory };
    onAddFood(newFood);
    onClose();
  }

  // A food is valid when: it has a name, calories above 0, and no negative numbers.
// Empty macros count as 0, which is fine.
const isValid =
    name.trim() !== "" &&
    Number(calories) > 0 &&
    Number(protein) >= 0 &&
    Number(carbs) >= 0 &&
    Number(fat) >= 0 &&
    Number(weight) >= 0;



  return (
    // OVERLAY: covers the screen, dims and blurs the page behind
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">

      {/* CARD: the white box. It stays open until the very end of the file. */}
      <div className="w-full max-w-sm max-h-[90vh] overflow-y-auto p-5 rounded-2xl bg-white shadow-lg">

        {/* Header row: title + close button */}
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-semibold capitalize">Add to {selectedCategory}</h3>
          <button onClick={onClose}>×</button>
        </div>

        {/* Tabs */}
        <div className="flex p-1 rounded-full bg-zinc-100 w-fit mb-4">
          <button
            onClick={() => setActiveTab("manual")}
            className={`px-4 h-8 rounded-full text-xs font-medium transition ${activeTab === "manual" ? "bg-white shadow-sm" : "text-zinc-500"}`}
          >
            Manual
          </button>
          <button
            onClick={() => setActiveTab("scan")}
            className={`px-4 h-8 rounded-full text-xs font-medium transition ${activeTab === "scan" ? "bg-white shadow-sm" : "text-zinc-500"}`}
          >
            Scan
          </button>
        </div>

        {/* Manual tab (also the review screen after a scan) or Scan tab */}
        {activeTab === "manual" ? (
          <div className="space-y-3">
            <input value={name} type="text" onChange={e => setName(e.target.value)} placeholder="Food name"
              className="w-full h-11 rounded-xl border border-zinc-200 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-zinc-900" />
            <input value={calories} type="number" onChange={e => setCalories(e.target.value)} placeholder="Calories"
              className="w-full h-11 rounded-xl border border-zinc-200 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-zinc-900" />
            <input value={protein} type="number" onChange={e => setProtein(e.target.value)} placeholder="Protein"
              className="w-full h-11 rounded-xl border border-zinc-200 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-zinc-900" />
            <input value={carbs} type="number" onChange={e => setCarbs(e.target.value)} placeholder="Carbs"
              className="w-full h-11 rounded-xl border border-zinc-200 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-zinc-900" />
            <input value={fat} type="number" onChange={e => setFat(e.target.value)} placeholder="Fat"
              className="w-full h-11 rounded-xl border border-zinc-200 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-zinc-900" />
            <input value={weight} type="number" onChange={e => setWeight(e.target.value)} placeholder="Weight (g)"
              className="w-full h-11 rounded-xl border border-zinc-200 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-zinc-900" />
          </div>
        ) : (
          <button
            onClick={() => {
              setName("Jollof Rice");
              setCalories(400);
              setProtein(8);
              setCarbs(70);
              setFat(10);
              setWeight(300);
              // After "scanning", go to the manual tab so the user can review and fix the values
              setActiveTab("manual");
            }}
            className="w-full rounded-xl border border-dashed border-zinc-300 bg-zinc-50 p-6 text-center text-sm hover:bg-zinc-100 transition"
          >
            Scan Food
          </button>
        )}

        {/* Save button */}
        <button
    onClick={handleSave}
    disabled={!isValid}
    className={`w-full h-11 rounded-full text-sm font-medium mt-4 transition ${isValid ? "bg-zinc-900 text-white hover:bg-black" : "bg-zinc-200 text-zinc-400 cursor-not-allowed"}`}
>
    Add Food
</button>
      </div>{/* closes the CARD */}
    </div>/* closes the OVERLAY */
  );
}

export default AddFood