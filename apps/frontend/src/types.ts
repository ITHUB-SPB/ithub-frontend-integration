export type Course = {
  id: string;
  title: string;
};

export type User = {
  username: string;
  role: "user" | "admin";
};

export type RecordItem = {
  id: number;
  created_at: string;
  course: Course;
  author: User;
};

export type RecordsAll = {
  data: RecordItem[];
  data_count: number;
};

export type LoginResultData = {
  access_token: string;
  token_type: "bearer";
};

export type GetMeResultData = User;

export type RegisterResultData = void;

export type RecordCreateData = {
  course_id: string;
};

export type RecordQueryParams = {
  accessToken?: string | null;
  author?: string | null;
};

export type LoginMutationParams = {
  username: string;
  password: string;
};

export type RegisterMutationParams = LoginMutationParams;

export type CreateRecordMutationParams = RecordCreateData & {
  accessToken: string;
};

export type DeleteRecordMutationParams = {
  id: number;
  accessToken: string;
};
