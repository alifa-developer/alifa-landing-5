export interface FAQ {
  id: string;
  question: string;
  answer: string;
  createdAt: string | null;
  updatedAt: string | null;
}

export interface DataWrapped<T> {
  data: T;
}
