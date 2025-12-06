"use client"

export default function SearchBar() {
  return (
    <div className="hidden md:flex flex-1 justify-center px-6">
  <div className="relative w-full max-w-2xl"> {/* increased max width */}
    <input
      type="text"
      placeholder="Search posts, subjects, or users..."
      className="w-full pl-12 pr-4 py-3 text-lg rounded-full bg-primary-foreground text-foreground border border-border focus:outline-none focus:ring-2 focus:ring-accent shadow-sm"
    />
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="absolute left-4 top-3 h-5 w-5 text-muted-foreground"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 1110.5 3a7.5 7.5 0 016.15 13.65z"
      />
    </svg>
  </div>
</div>

  )
}
