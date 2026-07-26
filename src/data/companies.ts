export type Company = {
  id: number;
  name: string;
  owner: string;
  phone: string;
  subscription: "مجاني" | "شهري" | "سنوي";
  status: "فعال" | "موقوف";
};

export const companies: Company[] = [
  {
    id: 1,
    name: "شركة النور",
    owner: "أحمد علي",
    phone: "07701234567",
    subscription: "سنوي",
    status: "فعال",
  },
  {
    id: 2,
    name: "شركة المستقبل",
    owner: "محمد حسن",
    phone: "07801234567",
    subscription: "شهري",
    status: "فعال",
  },
  {
    id: 3,
    name: "شركة بغداد",
    owner: "علي كريم",
    phone: "07901234567",
    subscription: "مجاني",
    status: "موقوف",
  },
];