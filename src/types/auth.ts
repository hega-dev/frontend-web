export type LoginPayload = {
  email: string;
  password: string;
};

export type LoginResponse = {
  token: string;
};

export type ApiError = {
  message: string;
  errors?: Record<string, string[]>;
};

export type TaskStatus = "todo" | "in_progress" | "done";

export type Task = {
  id: number;
  user_id: number;
  title: string;
  status: TaskStatus;
  created_at: string;
  updated_at: string;
};
