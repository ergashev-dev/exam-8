export interface Expense {
  id: number;
  description: string;
  amount: number;
  category: string;
  date: string;
}

export const expenses: Expense[] = [
  {
    id: 1,
    description: "Oziq-ovqat mahsulotlari",
    amount: 250000,
    category: "Oziq-ovqat",
    date: "2026-12-01"
  },
  {
    id: 2,
    description: "Taksi xizmati",
    amount: 45000,
    category: "Transport",
    date: "2026-12-01"
  },
  {
    id: 3,
    description: "Elektr energiyasi",
    amount: 120000,
    category: "Kommunal",
    date: "2026-12-02"
  },
  {
    id: 4,
    description: "Internet to'lovi",
    amount: 90000,
    category: "Kommunal",
    date: "2026-12-02"
  },
  {
    id: 5,
    description: "Kurs uchun to'lov",
    amount: 500000,
    category: "Ta'lim",
    date: "2026-12-03"
  },
  {
    id: 6,
    description: "Tushlik",
    amount: 35000,
    category: "Oziq-ovqat",
    date: "2026-12-03"
  },
  {
    id: 7,
    description: "Avtobus kartasi",
    amount: 50000,
    category: "Transport",
    date: "2026-12-04"
  },
  {
    id: 8,
    description: "Kiyim xaridi",
    amount: 320000,
    category: "Kiyim-kechak",
    date: "2026-12-04"
  },
  {
    id: 9,
    description: "Dorixona",
    amount: 65000,
    category: "Salomatlik",
    date: "2026-12-05"
  },
  {
    id: 10,
    description: "Kofe",
    amount: 25000,
    category: "Oziq-ovqat",
    date: "2026-12-05"
  },
  {
    id: 11,
    description: "Mobil aloqa",
    amount: 30000,
    category: "Aloqa",
    date: "2026-12-06"
  },
  {
    id: 12,
    description: "Kino chiptasi",
    amount: 60000,
    category: "Ko'ngilochar",
    date: "2026-12-06"
  },
  {
    id: 13,
    description: "Uy uchun tozalash vositalari",
    amount: 85000,
    category: "Uy-ro'zg'or",
    date: "2026-12-07"
  },
  {
    id: 14,
    description: "Benzin",
    amount: 200000,
    category: "Transport",
    date: "2026-12-07"
  },
  {
    id: 15,
    description: "Kitob xaridi",
    amount: 75000,
    category: "Ta'lim",
    date: "2026-12-08"
  },
  {
    id: 16,
    description: "Restoranda ovqatlanish",
    amount: 180000,
    category: "Oziq-ovqat",
    date: "2026-12-09"
  },
  {
    id: 17,
    description: "Suv to'lovi",
    amount: 40000,
    category: "Kommunal",
    date: "2026-12-10"
  },
  {
    id: 18,
    description: "Sport zal abonementi",
    amount: 150000,
    category: "Sport",
    date: "2026-12-11"
  },
  {
    id: 19,
    description: "Sartaroshxona",
    amount: 50000,
    category: "Shaxsiy parvarish",
    date: "2026-12-12"
  },
  {
    id: 20,
    description: "Kundalik xarajatlar",
    amount: 100000,
    category: "Boshqa",
    date: "2026-12-13"
  }
];