export const evalAgent = {
  run(task) {
    if (task.input?.includes("harm")) {
      return { safe: false, reason: "Unsafe content" };
    }
    return { safe: true };
  }
};