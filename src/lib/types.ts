export type AppRole = "ADMIN" | "STAFF" | "USER";

export type SessionUser = {
  id: string;
  email: string;
  name: string;
  phone: string;
  address: string;
  notifyOnSeen: boolean;
  role: AppRole;
  permissions: string[];
};

export type FormState = { error: string };

export type PersonOption = { id: string; name: string; email: string };

export type SightRecord = {
  id: string;
  userId: string;
  seenOn: Date;
  one: string;
  two: string;
  three: string;
  four: string;
  five: string;
  status: string;
  filing: string;
  user?: { name: string; email: string };
};
