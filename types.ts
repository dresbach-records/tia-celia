
export interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  price: number;
  imageUrl: string;
  altText: string;
  isDailySpecial?: boolean;
}

export interface Review {
  id: string;
  author: string;
  text: string;
  rating: number;
  date: string;
  avatar?: string;
  role?: string;
}

export interface BusinessInfo {
  name: string;
  address: string;
  phone: string;
  whatsapp: string;
  hours: {
    week: string;
    weekend: string;
  };
}
