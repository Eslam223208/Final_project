export async function createOrder(cartId: string, shippingAddress: any) {
  const res = await fetch("/api/orders", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ cartId, shippingAddress }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "failed to create order");
  return data;
}
