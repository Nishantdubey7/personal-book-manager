export type BookStatus = "want_to_read" | "reading" | "completed";

export interface User {
  _id: string;
  name: string;
  email: string;
  createdAt: string;
  updatedAt: string;
}

export interface Book {
  _id: string;
  user: string;
  title: string;
  author: string;
  tags: string[];
  status: BookStatus;
  notes: string;
  rating: number;
  coverColor: string;
  createdAt: string;
  updatedAt: string;
}

export interface Stats {
  total: number;
  wantToRead: number;
  reading: number;
  completed: number;
  tags: string[];
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data: T;
  count?: number;
}

export interface AuthResponseData {
  user: User;
  token: string;
}

export interface BookFormValues {
  title: string;
  author: string;
  tags: string;
  status: BookStatus;
  notes?: string;
  rating?: number;
  coverColor?: string;
}
