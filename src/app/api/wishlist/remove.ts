// This file is deprecated - use /api/wishlist/remove/ instead
export async function DELETE() {
  return new Response("Moved", { status: 301, headers: { Location: "/api/wishlist/remove" } });
}
