export interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  type?: 'text' | 'button' | 'calendar' | 'confirmation';
  options?: string[];
  metadata?: Record<string, unknown>;
}

export interface ChatState {
  messages: Message[];
  currentStep: ChatStep;
  userInfo: UserInfo;
  appointmentData: AppointmentData;
  isLoading: boolean;
}

export interface UserInfo {
  name?: string;
  email?: string;
  phone?: string;
  reason?: string;
  preferredDate?: string;
  preferredTime?: string;
}

export interface AppointmentData {
  date: string;
  time: string;
  duration: number;
  type: string;
  notes?: string;
}

export const ChatStep = {
  WELCOME: 'welcome',
  COLLECT_NAME: 'collect_name',
  COLLECT_EMAIL: 'collect_email',
  COLLECT_PHONE: 'collect_phone',
  COLLECT_REASON: 'collect_reason',
  SELECT_DATE: 'select_date',
  SELECT_TIME: 'select_time',
  CONFIRM_APPOINTMENT: 'confirm_appointment',
  SCHEDULE_APPOINTMENT: 'schedule_appointment',
  APPOINTMENT_CONFIRMED: 'appointment_confirmed'
} as const;

export type ChatStep = typeof ChatStep[keyof typeof ChatStep];

export interface CalendarEvent {
  id: string;
  title: string;
  start: Date;
  end: Date;
  description?: string;
  attendees?: string[];
}
