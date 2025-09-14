// Mock dishes shaped like your JSON. Images are taken from the data:
// If dish.image is null, we show category.image (from the dataset).
export const FALLBACK_IMG = "/images/dish1.svg";

const northIndianCategory = {
  id: 1,
  name: "North Indian",
  image: "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/north_indian.png",
  isRecommendedForMealSuggestion: true
};

// 30 MAIN COURSE VEG items Kadhai Paneer 1..30 with image: null (as in your data)
const mainVeg = Array.from({length: 30}, (_, i) => ({
  categoryId: 1,
  mealType: "MAIN COURSE",
  type: "VEG",
  description: "Paneer cubes in spicy onion gravy with onions and capsicum cubes.",
  image: null, // use category.image in UI
  category: northIndianCategory,
  dishType: "CURRY",
  forChefit: true,
  forParty: true,
  nameHi: "",
  nameBn: "",
  id: i + 1,
  name: `Kadhai Paneer ${i + 1}`
}));

// A couple of other categories to showcase tabs
const starters = [
  {
    id: 1001,
    categoryId: 1, mealType: "STARTER", type: "NON_VEG",
    description: "Tandoori chicken marinated with spices and grilled.",
    image: null, // category image will be used
    category: northIndianCategory, dishType: "GRILL",
    forChefit: true, forParty: true, nameHi:"", nameBn:"", name: "Tandoori Chicken"
  },
  {
    id: 1002,
    categoryId: 1, mealType: "STARTER", type: "VEG",
    description: "Crispy paneer tikka with spices.",
    image: null,
    category: northIndianCategory, dishType: "GRILL",
    forChefit: true, forParty: true, nameHi:"", nameBn:"", name: "Paneer Tikka"
  }
];

const desserts = [
  {
    id: 2001,
    categoryId: 1, mealType: "DESSERT", type: "VEG",
    description: "Gulab Jamun in sugar syrup.",
    image: null, category: northIndianCategory, dishType: "SWEET",
    forChefit: true, forParty: true, nameHi:"", nameBn:"", name: "Gulab Jamun"
  }
];

const sides = [
  {
    id: 3001,
    categoryId: 1, mealType: "SIDES", type: "VEG",
    description: "Jeera Rice flavored with cumin.",
    image: null, category: northIndianCategory, dishType: "RICE",
    forChefit: true, forParty: true, nameHi:"", nameBn:"", name: "Jeera Rice"
  }
];

export const dishes = [
  ...mainVeg,
  ...starters,
  ...desserts,
  ...sides
];
