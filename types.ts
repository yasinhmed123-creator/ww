export interface Review {
  id: string;
  authorId: string;
  authorName: string;
  authorImageUrl: string;
  rating: number; // 1 to 5
  text: string;
  createdAt: string; // ISO date string
}

export interface User {
  id: string;
  name: string;
  email: string;
  city: string;
  profilePhotoUrl: string;
  role: 'admin' | 'user';
  favoriteListingIds: string[];
  reviews: Review[];
}

export interface Listing {
  id: string;
  title: string;
  description: string;
  price: number;
  category: string;
  city: string;
  imageUrls: string[]; // Changed from imageUrl
  seller: User;
  createdAt: string; // ISO date string
}

export interface Filters {
  city: string;
  category: string;
  priceMin: number;
  priceMax: number;
  searchQuery: string;
}

export interface Message {
    id: string;
    senderId: string;
    text: string;
    timestamp: string; // ISO date string
    status?: 'sent' | 'delivered' | 'read';
}

export interface Chat {
    id: string;
    listing: Listing;
    participants: [User, User];
    messages: Message[];
}