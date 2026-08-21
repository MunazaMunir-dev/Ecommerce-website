import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail",

  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export const sendOrderEmail = async ({
  customerEmail,
  customerName,
  orderId,
  total,
  products,
}) => {
  const productList = products
    .map(
      (item) =>
        `${item.name} × ${item.quantity} — PKR ${Number(
          item.price * item.quantity
        ).toLocaleString()}`
    )
    .join("\n");

  await transporter.sendMail({
    from: `"ShopEase" <${process.env.EMAIL_USER}>`,
    to: process.env.ADMIN_EMAIL,
    subject: `🛍️ New Order Received #${orderId}`,
    text: `
New order received!

Customer: ${customerName}
Email: ${customerEmail}

Order ID: ${orderId}

Products:

${productList}

Total:
PKR ${Number(total).toLocaleString()}
`,
  });

  await transporter.sendMail({
    from: `"ShopEase" <${process.env.EMAIL_USER}>`,
    to: customerEmail,
    subject: "✅ Your ShopEase Order Has Been Placed",
    text: `
Hi ${customerName},

Thank you for shopping with ShopEase ❤️

Your order has been successfully placed.

Order ID:
${orderId}

Products:

${productList}

Total:
PKR ${Number(total).toLocaleString()}

Payment Status:
Pending

We will process your order shortly.

Thank you for choosing ShopEase!
`,
  });
};