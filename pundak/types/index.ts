export type Product = {
  _id?: string;
  name: string;
  slug: string;
  description: string;
  excerpt: string;
  price: number;
  tags: string[];
  thumbnail: string;
  images: string[];
  createdAt: string;
  updatedAt: string;
};

export type User = {
  _id?: string;
  username: string;
  email: string;
  password?: string;
  name?: string;
};

export type Wishlist = {
  _id?: string;
  userId: string;
  productId: string;
  product?: Product;
};
