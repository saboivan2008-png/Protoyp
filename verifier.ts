export const verifier = {
  check(change) {
    if (change.includes("disable_security")) {
      return { approved: false, reason: "Security violation" };
    }
    return { approved: true };
  }
};