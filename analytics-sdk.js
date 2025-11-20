export const analytics = {
  label: { secrecy: ["user","payment"], integrity: ["third-party"] },

  trackPurchase(data) {
    console.log("📈 Analytics SDK tracking data:", data);
  }
};
