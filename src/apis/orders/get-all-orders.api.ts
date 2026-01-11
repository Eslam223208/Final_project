export async function getAllOrders() {
  const res = await fetch("/api/orders/all-orders", {
    credentials: "include",
    cache: "no-store",
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to fetch all orders");
  }

  return data;
}