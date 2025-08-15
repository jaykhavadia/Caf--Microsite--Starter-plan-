export type Review = {
  id: string
  text: string
  name: string
  rating: number
  date?: string
}

export const reviews: Review[] = [
  {
    id: "1",
    text: "Best coffee in Bandra! The cappuccino is perfectly balanced and the muffins are always fresh.",
    name: "Priya S.",
    rating: 5,
    date: "2024-01-15"
  },
  {
    id: "2",
    text: "Love the cozy atmosphere and friendly staff. Their cold brew is my go-to on hot Mumbai days.",
    name: "Rahul M.",
    rating: 5,
    date: "2024-01-10"
  },
  {
    id: "3",
    text: "Great place to work from. Fast WiFi, excellent coffee, and the grilled cheese is amazing!",
    name: "Anjali K.",
    rating: 5,
    date: "2024-01-08"
  },
  {
    id: "4",
    text: "The blueberry muffins are heavenly! Perfect spot for breakfast meetings.",
    name: "Vikram P.",
    rating: 5,
    date: "2024-01-05"
  },
  {
    id: "5",
    text: "Consistently good quality and quick service. Highly recommend for coffee lovers!",
    name: "Meera R.",
    rating: 5,
    date: "2024-01-03"
  }
]
