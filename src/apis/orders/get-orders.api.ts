export async function getOrders() {
  const res = await fetch("/api/orders", {
    method: "GET",
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "failed to fetch orders");
  return data;
}
