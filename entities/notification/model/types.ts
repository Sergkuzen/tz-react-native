export type NotificationTypes = 'travel' | 'payments' | 'security' | 'system' | 'delivery';

export interface Notification {
  id: number;
  label: string;
  text: string | null;
  type: NotificationTypes;
  date: string;
  source: string;
  sourceId: number;
  payload: {
    type?: string;
    numberCard?: string;
    balance?: string;
    ip?: string;
    location?: string;
    userImage?: string;
    amount?: number;
  } | null;
  read: boolean;
}