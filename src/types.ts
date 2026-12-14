export type Recipe = {
    id: number;
    name: string;
    image: string;
    cuisine: string;
    difficulty: string;
    rating: number;
    prepTimeMinutes: number;
    cookTimeMinutes: number;
    mealType: string[];
};

export interface Product {
  id: number;
  title: string;
  price: number;
  category: string;
  rating: number;
  thumbnail: string;
}