export async function createCheckoutSession(cartId: string, successUrl: string) {
  const res = await fetch(`/api/orders/checkout-session?cartId=${cartId}&url=${encodeURIComponent(successUrl)}`, {
    method: "POST",
    credentials: "include",
    cache: "no-store",
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to create checkout session");
  }

  return data;
}