function Header() {
  // toLocaleDateString turns today's date into readable text, e.g. "Monday, Oct 26".
  // "en-US" is the language/format. The object says which parts to show.
  const date = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "short",
    day: "numeric",
  });

  return (
    // max-w-sm mx-auto -> same width and centring as your other cards
    // flex items-end justify-between -> date/title on the left, badge on the right
    <div className="max-w-sm mx-auto px-1 pt-6 flex items-end justify-between">

      <div>
        {/* uppercase tracking-wide -> small spaced capitals, like the reference */}
        <p className="text-[11px] font-medium uppercase tracking-wide text-zinc-500">
          {date}
        </p>
        {/* the big "Today" title */}
        <h1 className="text-3xl font-bold text-zinc-900">Today</h1>
      </div>

      {/* Dark pill badge. Change the text, or delete this div if you don't want it. */}
      <span className="h-7 px-3 flex items-center rounded-full bg-zinc-900 text-white text-xs font-medium">
        MVP • React
      </span>

    </div>
  );
}

export default Header