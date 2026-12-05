import { STORE } from "@/app/data/tantaraData";

export function inr(amount) {
  return `₹${Number(amount).toLocaleString("en-IN")}`;
}

export function waLink(message) {
  return `https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function productMessage(product, options, qty) {
  const opts = Object.entries(options)
    .map(([key, value]) => `${key}: ${value}`)
    .join("\n");

  return [
    `Hi ${STORE.name}!`,
    `I would like to order:`,
    `• ${product.name} — ${inr(product.price)}`,
    opts,
    `Quantity: ${qty}`,
    ``,
    `Please confirm availability.`,
  ]
    .filter((line) => line !== "")
    .join("\n");
}

export function cartMessage(items, customer) {
  const lines = items.map((item, index) => {
    const opts = Object.entries(item.options)
      .map(([key, value]) => `${key}: ${value}`)
      .join(", ");
    return `${index + 1}. ${item.name}${opts ? ` (${opts})` : ""} × ${item.qty} — ${inr(item.price * item.qty)}`;
  });

  const address = [customer.address, customer.city, customer.pincode]
    .filter(Boolean)
    .join(", ");

  return [
    `Hi ${STORE.name}!`,
    `I would like to place this order:`,
    ...lines,
    `Shipping: Complimentary`,
    ``,
    `Name: ${customer.name}`,
    `Phone: ${customer.phone}`,
    address ? `Address: ${address}` : "",
    customer.notes ? `Note: ${customer.notes}` : "",
  ]
    .filter((line) => line !== "")
    .join("\n");
}
