interface ShippingAddress {
  details: string;
  phone: string;
  city: string;
}

export async function createCashOrder(cartId: string, shippingAddress: ShippingAddress) {
  const res = await fetch(`/api/orders/create-cash-order?cartId=${cartId}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ shippingAddress }),
    credentials: "include",
    cache: "no-store",
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to create cash order");
  }

  return data;
}