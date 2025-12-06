"use client"

interface PointsBadgeProps {
  points: number
}

export default function PointsBadge({ points }: PointsBadgeProps) {
  return (
    <div className="inline-block px-2 sm:px-3 py-1 rounded-full bg-accent text-accent-foreground font-medium shadow-sm text-sm sm:text-base truncate max-w-full text-center">
      {points} pts
    </div>
  )
}
