/** Demo data for the admin back-office so screens render before the DB is wired. */

export type AdminBookingStatus =
  | "PENDING"
  | "CONFIRMED"
  | "IN_PROGRESS"
  | "COMPLETED"
  | "CANCELLED"
  | "NO_SHOW";

export const statusLabel: Record<AdminBookingStatus, string> = {
  PENDING: "En attente",
  CONFIRMED: "Confirmée",
  IN_PROGRESS: "En cours",
  COMPLETED: "Terminée",
  CANCELLED: "Annulée",
  NO_SHOW: "No-show",
};

export const statusColor: Record<AdminBookingStatus, string> = {
  PENDING: "bg-amber-100 text-amber-800",
  CONFIRMED: "bg-emerald-100 text-emerald-800",
  IN_PROGRESS: "bg-blue-100 text-blue-800",
  COMPLETED: "bg-gray-100 text-gray-700",
  CANCELLED: "bg-red-100 text-red-700",
  NO_SHOW: "bg-red-100 text-red-700",
};

export type AdminBooking = {
  ref: string;
  customer: string;
  phone: string;
  car: string;
  plate: string;
  pickupAt: string;
  returnAt: string;
  pickupLocation: string;
  total: number;
  caution: number;
  paid: boolean;
  status: AdminBookingStatus;
};

export const demoBookings: AdminBooking[] = [
  { ref: "AD-2026-0457", customer: "Youssef Bennani", phone: "+212661181389", car: "Dacia Duster", plate: "12348-A-40", pickupAt: "2026-06-15T10:00", returnAt: "2026-06-22T10:00", pickupLocation: "Aéroport", total: 3010, caution: 8000, paid: false, status: "CONFIRMED" },
  { ref: "AD-2026-0458", customer: "Sara El Amrani", phone: "+212662000111", car: "Hyundai i10", plate: "12346-A-40", pickupAt: "2026-06-13T09:00", returnAt: "2026-06-16T09:00", pickupLocation: "Agence centre-ville", total: 660, caution: 3000, paid: false, status: "PENDING" },
  { ref: "AD-2026-0455", customer: "Marc Dubois", phone: "+212663222333", car: "Renault Clio", plate: "12347-A-40", pickupAt: "2026-06-10T14:00", returnAt: "2026-06-13T14:00", pickupLocation: "Aéroport", total: 840, caution: 3000, paid: true, status: "IN_PROGRESS" },
  { ref: "AD-2026-0452", customer: "Fatima Zahra", phone: "+212664333444", car: "Kia Picanto", plate: "12349-A-40", pickupAt: "2026-06-05T10:00", returnAt: "2026-06-09T10:00", pickupLocation: "Agence centre-ville", total: 960, caution: 3000, paid: true, status: "COMPLETED" },
  { ref: "AD-2026-0450", customer: "John Smith", phone: "+212665444555", car: "Hyundai Tucson", plate: "12350-A-40", pickupAt: "2026-06-12T11:00", returnAt: "2026-06-12T11:00", pickupLocation: "Aéroport", total: 2200, caution: 8000, paid: false, status: "NO_SHOW" },
];

export type AdminCar = {
  name: string;
  plate: string;
  category: string;
  status: "AVAILABLE" | "RENTED" | "MAINTENANCE" | "OUT_OF_SERVICE";
  mileage: number;
  nextOilKm: number;
  insuranceExpiry: string;
  dailyRate: number;
};

export const demoFleet: AdminCar[] = [
  { name: "Dacia Logan", plate: "12345-A-40", category: "Berline", status: "AVAILABLE", mileage: 42000, nextOilKm: 1200, insuranceExpiry: "2026-11-20", dailyRate: 320 },
  { name: "Hyundai i10", plate: "12346-A-40", category: "Citadine", status: "AVAILABLE", mileage: 31000, nextOilKm: 4000, insuranceExpiry: "2026-09-05", dailyRate: 220 },
  { name: "Renault Clio", plate: "12347-A-40", category: "Citadine", status: "RENTED", mileage: 55000, nextOilKm: 800, insuranceExpiry: "2026-06-25", dailyRate: 280 },
  { name: "Dacia Duster", plate: "12348-A-40", category: "SUV", status: "AVAILABLE", mileage: 28000, nextOilKm: 6000, insuranceExpiry: "2027-01-10", dailyRate: 450 },
  { name: "Kia Picanto", plate: "12349-A-40", category: "Citadine", status: "MAINTENANCE", mileage: 67000, nextOilKm: 0, insuranceExpiry: "2026-08-15", dailyRate: 240 },
  { name: "Hyundai Tucson", plate: "12350-A-40", category: "SUV", status: "AVAILABLE", mileage: 19000, nextOilKm: 7500, insuranceExpiry: "2026-12-01", dailyRate: 550 },
];
