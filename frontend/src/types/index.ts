export interface User {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
}

export interface EventItem {
  _id: string;
  eventCode: string;
  name: string;
  venue: string;
  category: string;
  date: string;
  price: number;
  seatsAvailable: number;
}

export interface Booking {
  _id: string;
  tickets: number;
  unitPrice: number;
  totalPrice: number;
  status: 'confirmed' | 'cancelled';
  bookedAt: string;
  event: Pick<EventItem, '_id' | 'eventCode' | 'name' | 'venue' | 'date' | 'price'> | null;
}
