export const getPaymentStatus = (tenant, month) => {
  const payment = tenant.payments?.[month];

  if (payment?.paid) return "paid";
  if (!tenant.dueDay) return "pending";

  const [year, monthNumber] = month.split("-");

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const dueDate = new Date(
    Number(year),
    Number(monthNumber) - 1,
    tenant.dueDay
  );
  dueDate.setHours(0, 0, 0, 0);

  const diffDays = Math.ceil(
    (dueDate - today) / (1000 * 60 * 60 * 24)
  );

  if (diffDays < 0) return "overdue";
  if (diffDays <= 3) return "warning";

  return "pending";
};
