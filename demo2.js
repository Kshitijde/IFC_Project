import { NodeCOWL } from "./nodeCOWL.js";
import { mainApp } from "./mainApp.js";
import { payment } from "./payment.js";
import { analytics } from "./analytics-sdk.js";
import { secureImport } from "./nodeCOWL-loader.js";

const cowl = new NodeCOWL();

// Register module contexts
cowl.register("mainApp", mainApp);
cowl.register("payment", payment);
cowl.register("analytics", analytics);

// Securely import untrusted analytics into payment
const analyticsProxy = secureImport(cowl, "payment", "analytics", analytics);

// Main flow
const userData = mainApp.handleUserRequest({ name: "Alice", amount: 100 });

// This call automatically checks IFC before invoking analytics.trackPurchase
try {
  payment.processPayment(userData, analyticsProxy);
} catch (e) {
  console.error(e.message);
}
