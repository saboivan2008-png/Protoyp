export const selfwrite = {
  propose(change) {
    return {
      draft: change,
      status: "draft",
      next: "verifier"
    };
  }
};