"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { getCart, getCartTotal, clearCart, CartItem } from "@/lib/cart";

type FormData = {
  firstName: string;
  lastName: string;
  email: string;
  address: string;
  city: string;
  postcode: string;
  country: string;
  cardNumber: string;
  expiry: string;
  cvv: string;
};

type FormErrors = Partial<Record<keyof FormData, string>>;

export default function CheckoutPage() {
  const router = useRouter();
  const [cart, setCart] = useState<CartItem[]>([]);
  const [form, setForm] = useState<FormData>({
    firstName: "", lastName: "", email: "",
    address: "", city: "", postcode: "", country: "United Kingdom",
    cardNumber: "", expiry: "", cvv: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => { setCart(getCart()); }, []);

  function validate(): boolean {
    const e: FormErrors = {};
    if (!form.firstName.trim()) e.firstName = "First name is required";
    if (!form.lastName.trim()) e.lastName = "Last name is required";
    // BUG #8: email field is never validated — blank email goes through
    if (!form.address.trim()) e.address = "Address is required";
    if (!form.city.trim()) e.city = "City is required";
    if (!form.postcode.trim()) e.postcode = "Postcode is required";
    if (!form.cardNumber.trim()) e.cardNumber = "Card number is required";
    if (!form.expiry.trim()) e.expiry = "Expiry date is required";
    if (!form.cvv.trim()) e.cvv = "CVV is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleChange(field: keyof FormData, value: string) {
    setForm(f => ({ ...f, [field]: value }));
    if (errors[field]) setErrors(e => ({ ...e, [field]: undefined }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);

    const subtotal = getCartTotal(cart);
    const shipping = 4.99;
    const total = subtotal + shipping;
    const orderId = "ORD-" + Math.random().toString(36).slice(2, 8).toUpperCase();

    const order = {
      id: orderId,
      date: new Date().toISOString(),
      items: cart,
      subtotal,
      shipping,
      // BUG #9: saves correct total to order history but confirmation page shows wrong amount
      total,
      email: form.email,
      name: `${form.firstName} ${form.lastName}`,
    };

    const orders = JSON.parse(localStorage.getItem("buggy_orders") || "[]");
    orders.unshift(order);
    localStorage.setItem("buggy_orders", JSON.stringify(orders));
    // BUG #9 cont: passes subtotal as total to confirmation screen instead of total
    localStorage.setItem("buggy_confirm", JSON.stringify({ ...order, total: subtotal }));
    clearCart();
    window.dispatchEvent(new Event("cart-updated"));

    setTimeout(() => router.push("/checkout/confirm"), 800);
  }

  const subtotal = getCartTotal(cart);
  const shipping = cart.length > 0 ? 4.99 : 0;
  const total = subtotal + shipping;

  if (cart.length === 0) {
    return (
      <div className="page" style={{ textAlign: "center", paddingTop: "4rem" }}>
        <p>Your cart is empty. <a href="/">Go shopping →</a></p>
      </div>
    );
  }

  return (
    <div className="page">
      <h1 className="page-title">Checkout</h1>
      <p className="page-subtitle">Almost there! Fill in your details below.</p>

      <form onSubmit={handleSubmit}>
        <div className="checkout-layout">
          <div>
            <div className="checkout-form-card" style={{ marginBottom: "1rem" }}>
              <h2>Contact & Delivery</h2>
              <div className="form-row">
                <div className="form-group">
                  <label>First Name</label>
                  <input value={form.firstName} onChange={e => handleChange("firstName", e.target.value)} placeholder="Jane" />
                  {errors.firstName && <div className="form-error">{errors.firstName}</div>}
                </div>
                <div className="form-group">
                  <label>Last Name</label>
                  <input value={form.lastName} onChange={e => handleChange("lastName", e.target.value)} placeholder="Smith" />
                  {errors.lastName && <div className="form-error">{errors.lastName}</div>}
                </div>
              </div>
              <div className="form-group">
                <label>Email address</label>
                <input type="text" value={form.email} onChange={e => handleChange("email", e.target.value)} placeholder="jane@example.com" />
                {errors.email && <div className="form-error">{errors.email}</div>}
              </div>
              <div className="form-group">
                <label>Street Address</label>
                <input value={form.address} onChange={e => handleChange("address", e.target.value)} placeholder="123 High Street" />
                {errors.address && <div className="form-error">{errors.address}</div>}
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>City</label>
                  <input value={form.city} onChange={e => handleChange("city", e.target.value)} placeholder="London" />
                  {errors.city && <div className="form-error">{errors.city}</div>}
                </div>
                <div className="form-group">
                  <label>Postcode</label>
                  <input value={form.postcode} onChange={e => handleChange("postcode", e.target.value)} placeholder="SW1A 1AA" />
                  {errors.postcode && <div className="form-error">{errors.postcode}</div>}
                </div>
              </div>
              <div className="form-group">
                <label>Country</label>
                <select value={form.country} onChange={e => handleChange("country", e.target.value)}>
                  <option>United Kingdom</option>
                  <option>Czech Republic</option>
                  <option>Slovakia</option>
                  <option>Germany</option>
                  <option>France</option>
                  <option>United States</option>
                </select>
              </div>
            </div>

            <div className="checkout-form-card">
              <h2>Payment</h2>
              <div className="form-group">
                <label>Card Number</label>
                <input value={form.cardNumber} onChange={e => handleChange("cardNumber", e.target.value)} placeholder="1234 5678 9012 3456" maxLength={19} />
                {errors.cardNumber && <div className="form-error">{errors.cardNumber}</div>}
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Expiry Date</label>
                  <input value={form.expiry} onChange={e => handleChange("expiry", e.target.value)} placeholder="MM/YY" maxLength={5} />
                  {errors.expiry && <div className="form-error">{errors.expiry}</div>}
                </div>
                <div className="form-group">
                  <label>CVV</label>
                  <input value={form.cvv} onChange={e => handleChange("cvv", e.target.value)} placeholder="123" maxLength={3} />
                  {errors.cvv && <div className="form-error">{errors.cvv}</div>}
                </div>
              </div>
              <button type="submit" className="place-order-btn" disabled={submitting}>
                {submitting ? "Placing order..." : `Place Order — $${total.toFixed(2)}`}
              </button>
            </div>
          </div>

          <div className="order-summary" style={{ top: "80px" }}>
            <h2>Your Order</h2>
            {cart.map((item, i) => (
              <div key={i} className="summary-row">
                <span>{item.name} × {item.quantity}</span>
                <span>${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
            <div className="summary-row"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
            <div className="summary-row"><span>Shipping</span><span>${shipping.toFixed(2)}</span></div>
            <div className="summary-total"><span>Total</span><span>${total.toFixed(2)}</span></div>
          </div>
        </div>
      </form>
    </div>
  );
}
