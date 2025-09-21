export type Message = {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  isError?: boolean;
};

export type UserData = {
  age: number;
  interests: string[];
};
