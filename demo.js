// // demo.js
// import { NodeCOWL } from "./nodeCOWL.js";
// import { mainApp } from "./mainApp.js";
// import { payment } from "./payment.js";
// import { analytics } from "./analytics.js";

// const cowl = new NodeCOWL();

// // Register all modules with policy labels
// cowl.register("mainApp", mainApp);
// cowl.register("payment", payment);
// cowl.register("analytics", analytics);

// // 1️⃣ Safe flow: mainApp → payment
// const userData = mainApp.handleUserRequest({ name: "Alice", amount: 49.99 });
// try {
//   cowl.send("mainApp", "payment", userData);
// } catch (e) {
//   console.error(e.message);
// }

// // 2️⃣ Unsafe flow: payment → analytics (user/payment → public)
// const paymentData = payment.processCard(userData);
// try {
//   cowl.send("payment", "analytics", paymentData);
// } catch (e) {
//   console.error(e.message);
// }
