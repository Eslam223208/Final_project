export async function getUserOrders() {
  const res = await fetch("/api/orders/user-orders", {
    credentials: "include",
    cache: "no-store",
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to fetch user orders");
  }

  return data;
}