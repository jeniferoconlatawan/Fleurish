// types/flower.ts
export interface Flower {
  id: string;
  name: string;
  family?: string;
  price: number;
  image: any; // require('../assets/flowers/...') or remote url string
  colors?: string[];
  description?: string;
  careTips?: string[];
  occasions?: string[];
}