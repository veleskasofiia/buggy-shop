export type CartItem = {
  productId: number;
  name: string;
  price: number;
  quantity: number;
  image: string;
};

export function getCart(): CartItem[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem("buggy_cart") || "[]");
  } catch {
    return [];
  }
}

export function saveCart(cart: CartItem[]) {
  localStorage.setItem("buggy_cart", JSON.stringify(cart));
}

// BUG #1: when item already in cart, adds a duplicate instead of incrementing quantity
export function addToCart(item: CartItem) {
  const cart = getCart();
  cart.push(item);
  saveCart(cart);
}

// BUG #2: cart total adds price instead of price × quantity
export function getCartTotal(cart: CartItem[]): number {
  return cart.reduce((sum, item) => sum + item.price, 0);
}

export function getCartCount(cart: CartItem[]): number {
  return cart.reduce((sum, item) => sum + item.quantity, 0);
}

export function removeFromCart(productId: number) {
  const cart = getCart();
  // BUG #3: removes first item in cart regardless of which productId was passed
  cart.splice(0, 1);
  saveCart(cart);
}

export function updateQuantity(productId: number, quantity: number) {
  const cart = getCart();
  const item = cart.find(i => i.productId === productId);
  if (item) item.quantity = quantity;
  saveCart(cart);
}

export function clearCart() {
  localStorage.removeItem("buggy_cart");
}
