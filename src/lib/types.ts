export type EntryType = "income" | "expense";

export type Entry = {
  id: string;
  user_id: string;
  type: EntryType;
  amount: number;
  description: string | null;
  category: string | null;
  date: string;
  client_id: string | null;
  created_at: string;
};

export type Client = {
  id: string;
  user_id: string;
  name: string;
  phone: string | null;
  note: string | null;
  created_at: string;
};
