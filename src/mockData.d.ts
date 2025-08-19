export interface User {
  id: number;
  name: string;
  role: string;
  email: string;
}

export interface Asset {
  id: string;
  name: string;
  location: string;
  status: string;
  addedBy: string;
  dateAdded: string;
  assignedTo?: string;
}

export interface Notification {
  id: number;
  type: string;
  message: string;
  date: string;
  read: boolean;
}

export const users: User[];
export const assets: Asset[];
export const notifications: Notification[];
export const locations: string[];
