
export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  badge?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  avatar: string;
}

export interface Offer {
  id: string;
  title: string;
  discount: string;
  code: string;
  image: string;
  expiry: string;
}

export interface Feature {
  title: string;
  description: string;
  icon: string;
}
