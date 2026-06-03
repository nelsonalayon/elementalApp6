export type UserSeed = {
  username: string;
  email: string;
  provider: string;
  confirmed: boolean;
  blocked: boolean;
};

export type ApartmentSeed = {
  idapto: number;
  name: string;
  apartmentvalue: number | null;
  link: string;
  deliver_date: string | null; // ISO date string e.g. "2026-01-01"
};

export type PaymentSeed = {
  downpaymentamount: number | null;
  payment_date: string | null;
  whomustpay: string;
  referenceapto: string;
  paid: boolean;
  apartment_index: number; // index into apartments array
  user_index: number;      // index into users array
};

export const users: UserSeed[] = [
  { username: "alice",   email: "alice@example.com",   provider: "local", confirmed: true,  blocked: false },
  { username: "bob",     email: "bob@example.com",     provider: "local", confirmed: true,  blocked: false },
  { username: "charlie", email: "charlie@example.com", provider: "local", confirmed: false, blocked: false },
  { username: "alan", email: "alan@example.com", provider: "local", confirmed: false, blocked: false },
];

export const apartments: ApartmentSeed[] = [
  { idapto: 101, name: "Apartment A", apartmentvalue: 120000, link: "https://example.com/apt-a", deliver_date: "2026-03-01" },
  { idapto: 102, name: "Apartment B", apartmentvalue: 150000, link: "https://example.com/apt-b", deliver_date: "2026-06-15" },  
];

export const payments: PaymentSeed[] = [
  { downpaymentamount: 5000,  payment_date: "2026-04-01", whomustpay: "alice",   referenceapto: "APT-101", paid: true,  apartment_index: 0, user_index: 0 },
  { downpaymentamount: 7500,  payment_date: "2026-04-15", whomustpay: "bob",     referenceapto: "APT-102", paid: false, apartment_index: 1, user_index: 1 },
  { downpaymentamount: 10000, payment_date: "2026-05-20", whomustpay: "alice",   referenceapto: "APT-101", paid: true,  apartment_index: 0, user_index: 0 },
  { downpaymentamount: 4200,  payment_date: "2026-06-02", whomustpay: "alan",    referenceapto: "APT-102", paid: false, apartment_index: 1, user_index: 3 },
  { downpaymentamount: 8900,  payment_date: "2026-06-05", whomustpay: "bob",     referenceapto: "APT-102", paid: true,  apartment_index: 1, user_index: 1 },
  { downpaymentamount: 6100,  payment_date: "2026-06-08", whomustpay: "alice",   referenceapto: "APT-101", paid: false, apartment_index: 0, user_index: 0 },
  { downpaymentamount: 2750,  payment_date: "2026-06-11", whomustpay: "charlie", referenceapto: "APT-101", paid: false, apartment_index: 0, user_index: 2 },
  { downpaymentamount: 9600,  payment_date: "2026-06-14", whomustpay: "alan",    referenceapto: "APT-102", paid: true,  apartment_index: 1, user_index: 3 },
  { downpaymentamount: 3300,  payment_date: "2026-06-18", whomustpay: "bob",     referenceapto: "APT-101", paid: false, apartment_index: 0, user_index: 1 },
  { downpaymentamount: 7450,  payment_date: "2026-06-21", whomustpay: "alice",   referenceapto: "APT-102", paid: true,  apartment_index: 1, user_index: 0 },
  { downpaymentamount: 5800,  payment_date: "2026-06-24", whomustpay: "charlie", referenceapto: "APT-102", paid: false, apartment_index: 1, user_index: 2 },
  { downpaymentamount: 4100,  payment_date: "2026-06-27", whomustpay: "alan",    referenceapto: "APT-101", paid: true,  apartment_index: 0, user_index: 3 },
  { downpaymentamount: 11200, payment_date: "2026-07-01", whomustpay: "bob",     referenceapto: "APT-102", paid: false, apartment_index: 1, user_index: 1 },
  { downpaymentamount: 2950,  payment_date: "2026-07-04", whomustpay: "alice",   referenceapto: "APT-101", paid: true,  apartment_index: 0, user_index: 0 },
  { downpaymentamount: 6700,  payment_date: "2026-07-07", whomustpay: "charlie", referenceapto: "APT-101", paid: false, apartment_index: 0, user_index: 2 },
  { downpaymentamount: 8400,  payment_date: "2026-07-10", whomustpay: "alan",    referenceapto: "APT-102", paid: false, apartment_index: 1, user_index: 3 },
  { downpaymentamount: 5150,  payment_date: "2026-07-13", whomustpay: "bob",     referenceapto: "APT-101", paid: true,  apartment_index: 0, user_index: 1 },
  { downpaymentamount: 7300,  payment_date: "2026-07-16", whomustpay: "alice",   referenceapto: "APT-102", paid: false, apartment_index: 1, user_index: 0 },
  { downpaymentamount: 4850,  payment_date: "2026-07-19", whomustpay: "charlie", referenceapto: "APT-102", paid: true,  apartment_index: 1, user_index: 2 },
  { downpaymentamount: 9050,  payment_date: "2026-07-22", whomustpay: "alan",    referenceapto: "APT-101", paid: false, apartment_index: 0, user_index: 3 },
  { downpaymentamount: 3600,  payment_date: "2026-07-25", whomustpay: "bob",     referenceapto: "APT-102", paid: true,  apartment_index: 1, user_index: 1 },
  { downpaymentamount: 6400,  payment_date: "2026-07-28", whomustpay: "alice",   referenceapto: "APT-101", paid: false, apartment_index: 0, user_index: 0 },
  { downpaymentamount: 7980,  payment_date: "2026-07-30", whomustpay: "charlie", referenceapto: "APT-101", paid: true,  apartment_index: 0, user_index: 2 },
];
