export type MenuItem = {
  id: string
  name: string
  priceInr: number
  veg: boolean
  tags?: string[]
  image?: string
  available?: boolean
  description?: string
}

export type MenuCategory = { 
  name: string
  items: MenuItem[]
}

export const menu: MenuCategory[] = [
  { 
    name: "Coffee", 
    items: [
      { 
        id: "cap", 
        name: "Cappuccino", 
        priceInr: 149, 
        veg: true, 
        description: "Double shot, textured milk",
        image: "/images/cappuccino.jpg",
        available: true,
        tags: ["hot", "popular"]
      },
      { 
        id: "cb", 
        name: "Cold Brew", 
        priceInr: 179, 
        veg: true,
        image: "/images/cold-brew.jpg",
        available: true,
        tags: ["cold", "refreshing"]
      },
      { 
        id: "lat", 
        name: "Café Latte", 
        priceInr: 159, 
        veg: true,
        image: "/images/latte.jpg",
        available: true,
        tags: ["hot", "smooth"]
      },
    ]
  },
  { 
    name: "Bakes", 
    items: [
      { 
        id: "bmf", 
        name: "Blueberry Muffin", 
        priceInr: 99, 
        veg: true,
        image: "/images/blueberry-muffin.jpg",
        available: true,
        tags: ["sweet", "fresh"]
      },
      { 
        id: "cro", 
        name: "Butter Croissant", 
        priceInr: 89, 
        veg: true,
        image: "/images/croissant.jpg",
        available: true,
        tags: ["flaky", "buttery"]
      },
    ]
  },
  { 
    name: "Quick Bites", 
    items: [
      { 
        id: "sand", 
        name: "Grilled Cheese Sandwich", 
        priceInr: 129, 
        veg: true,
        image: "/images/grilled-cheese.jpg",
        available: true,
        tags: ["savory", "filling"]
      },
      { 
        id: "salad", 
        name: "Garden Salad", 
        priceInr: 149, 
        veg: true,
        image: "/images/garden-salad.jpg",
        available: true,
        tags: ["healthy", "fresh"]
      },
    ]
  },
]
