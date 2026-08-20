export interface Review {
  id: string;
  author: string;
  date: string;
  comment: string;
  rating: number;
}

export interface House {
  id: string;
  name: string;
  description: string;
  address: string;
  city: string;
  country: string;
  bedrooms: number;
  beds: number;
  bathrooms: number;
  price: number;
  image: string;
  amenities: string[];
  reviews: Review[];
}

export const getHouseRating = ({ reviews }: House) => {
  if (!reviews.length) return 0;
  return reviews.reduce((total, review) => total + review.rating, 0) / reviews.length;
};
