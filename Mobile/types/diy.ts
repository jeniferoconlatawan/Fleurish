// types/diy.ts
export interface DIYItem {
  id: string;
  title: string;
  image?: any; // require('../assets/flowers/...') or url
  steps: string[];
}