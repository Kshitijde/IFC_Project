// mainApp.js
export const mainApp = {
  label: { secrecy: ["user"], integrity: ["trusted","third-party"] },
  handleUserRequest(userData) {
    console.log("👩‍💻 MainApp processing user data");
    return { ...userData, label: this.label };
  },
  // receive(data) {
  //   console.log("MainApp received data:", data);
  // },
};