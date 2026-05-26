/**
 * 📊 Attendance
 */
export interface Attendance {

  id: number;

  userId: number;

  checkIn: string;

  checkOut: string | null;

  createdAt: string;

  workedMinutes: number | null;
}