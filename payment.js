// // payment.js
// export const payment = {
//   label: { secrecy: ["user", "payment"], integrity: ["trusted"] },
//   processCard(data) {
//     console.log("💰 Processing payment securely for:", data.name);
//     return { status: "success", amount: data.amount, label: this.label };
//   },
//   receive(data) {
//     console.log("Payment module received:", data);
//   },
// };


export const payment = {
  label: { secrecy: ["user", "payment"], integrity: ["trusted","third-party"] },

  processPayment(userData, analytics) {
    console.log("💳 Processing payment securely for:", userData.name);

    // simulate some sensitive data
    const paymentRecord = {
      amount: userData.amount,
      user: userData.user,
      card: "****-****-****-4242",
      label: this.label
    };

    // Attempt to send to analytics (flow enforced automatically)
    analytics.trackPurchase(paymentRecord);
  }
};
