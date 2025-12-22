const tenantsData = [
  {
    id: 1,
    name: "Juan Pérez",
    unit: "Depto 1A",
    amount: 120000,
    dueDay: 5,
    payments: {
      "2025-01": { paid: false },
      "2025-02": { paid: true },
    },
  },
  {
    id: 2,
    name: "María Gómez",
    unit: "Depto 2B",
    amount: 135000,
    dueDay: 10,
    payments: {
      "2025-01": { paid: true },
      "2025-02": { paid: true },
    },
  },
  {
    id: 3,
    name: "Carlos López",
    unit: "Casa Centro",
    amount: 180000,
    dueDay: 15,
    payments: {
      "2025-01": { paid: false },
      "2025-02": { paid: false },
    },
  },
];

export default tenantsData;
