export interface Product {
  id: string;
  slug: string;
  name: string;
  price: number;
  rating: number;
  shortDescription: string;
  description: string;
  image: string;
  color: string;
  ingredients: string[];
  benefits: string[];
  nutrition: {
    calories: number;
    sugar: number;
    vitaminC: number;
  };
}

export const products: Product[] = [
  {
    id: "1",
    slug: "mango-blast",
    name: "Mango Blast",
    price: 149,
    rating: 4.8,
    shortDescription: "Tropical sweetness packed with Vitamin C and rich mango flavor.",
    description: "Experience the ultimate tropical getaway with our Mango Blast. Made from 100% organic Alphonso mangoes, this cold-pressed delight is rich in antioxidants, promotes eye health, and provides a natural energy boost to keep you going all day.",
    image: "https://images.unsplash.com/photo-1613478223719-2ab802602423?w=800&q=80",
    color: "from-yellow-400 to-orange-500",
    ingredients: ["Organic Mango", "A pinch of Mint", "Filtered Water"],
    benefits: ["Boosts Immunity", "Improves Digestion", "Rich in Antioxidants"],
    nutrition: {
      calories: 120,
      sugar: 22,
      vitaminC: 150,
    }
  },
  {
    id: "2",
    slug: "berry-boost",
    name: "Berry Boost",
    price: 199,
    rating: 4.9,
    shortDescription: "Antioxidant powerhouse featuring wild blueberries and strawberries.",
    description: "A super-blend of organic mixed berries. Berry Boost is meticulously cold-pressed to retain maximum nutrients. It's the perfect pre-workout drink or afternoon pick-me-up, loaded with natural vitamins and minerals.",
    image: "https://images.unsplash.com/photo-1556881286-fc6915169721?w=800&q=80",
    color: "from-purple-500 to-pink-500",
    ingredients: ["Wild Blueberries", "Strawberries", "Raspberries", "Acai"],
    benefits: ["Heart Health", "Skin Radiance", "Fights Free Radicals"],
    nutrition: {
      calories: 95,
      sugar: 14,
      vitaminC: 110,
    }
  },
  {
    id: "3",
    slug: "green-detox",
    name: "Green Detox",
    price: 179,
    rating: 4.7,
    shortDescription: "Cleanse your body with kale, spinach, and a hint of green apple.",
    description: "Hit the reset button with our Green Detox. This nutrient-dense juice is designed to flush out toxins, alkalize your body, and provide sustained energy without the sugar crash. It tastes remarkably refreshing thanks to the crisp green apple.",
    image: "https://images.unsplash.com/photo-1628557044797-f21a177c37ec?w=800&q=80",
    color: "from-green-400 to-emerald-600",
    ingredients: ["Kale", "Spinach", "Green Apple", "Cucumber", "Lemon", "Ginger"],
    benefits: ["Alkalizes Body", "Detoxifies Liver", "Supports Weight Loss"],
    nutrition: {
      calories: 75,
      sugar: 9,
      vitaminC: 180,
    }
  },
  {
    id: "4",
    slug: "citrus-energy",
    name: "Citrus Energy",
    price: 159,
    rating: 4.8,
    shortDescription: "Zesty orange and grapefruit to wake you up instantly.",
    description: "Start your morning right with Citrus Energy. Bursting with fresh oranges, grapefruits, and a zing of ginger, this vibrant blend awakens your senses and floods your system with immune-boosting Vitamin C.",
    image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=800&q=80",
    color: "from-orange-400 to-red-500",
    ingredients: ["Orange", "Grapefruit", "Lemon", "Ginger"],
    benefits: ["Extreme Vitamin C", "Awakens Senses", "Anti-inflammatory"],
    nutrition: {
      calories: 110,
      sugar: 18,
      vitaminC: 220,
    }
  },
  {
    id: "5",
    slug: "watermelon-chill",
    name: "Watermelon Chill",
    price: 139,
    rating: 4.6,
    shortDescription: "Hydrating and cooling watermelon perfect for hot days.",
    description: "Stay hydrated with Watermelon Chill. Made almost entirely of fresh, sweet watermelon with a subtle touch of mint. It's incredibly refreshing, excellent for post-workout recovery, and naturally sweet.",
    image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=800&q=80",
    color: "from-red-400 to-pink-500",
    ingredients: ["Watermelon", "Mint", "Lime"],
    benefits: ["Deep Hydration", "Muscle Recovery", "Low Calorie"],
    nutrition: {
      calories: 85,
      sugar: 16,
      vitaminC: 40,
    }
  },
  {
    id: "6",
    slug: "pineapple-mint",
    name: "Pineapple Mint",
    price: 169,
    rating: 4.9,
    shortDescription: "Sweet pineapple balanced with cool, refreshing mint.",
    description: "A match made in heaven. Sweet, tangy pineapple juice expertly balanced with fresh garden mint. Rich in bromelain, this juice aids digestion and helps reduce inflammation while delivering a vacation in a bottle.",
    image: "https://images.unsplash.com/photo-1525385133512-2f3bdd039054?w=800&q=80",
    color: "from-yellow-300 to-green-400",
    ingredients: ["Pineapple", "Fresh Mint"],
    benefits: ["Aids Digestion", "Reduces Inflammation", "Natural Energy"],
    nutrition: {
      calories: 130,
      sugar: 24,
      vitaminC: 130,
    }
  }
];
