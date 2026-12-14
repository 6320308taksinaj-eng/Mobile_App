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

export type products = {
    id: number;
    title: string;
    price: number;
    categoty: string;
    rating: number;
    thumbnail: string[]; 
}