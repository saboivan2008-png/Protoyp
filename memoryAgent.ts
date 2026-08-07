export const memoryAgent = {
  store: [],
  sanitize(data) {
    return data.replace(/[\w.-]+@[\w.-]+/g, "[email]");
  },
  write(data) {
    const sanitized = this.sanitize(data);
    this.store.push({ type: "fact", value: sanitized, time: Date.now() });
    return { status: "saved", value: sanitized };
  },
  read(query) {
    return this.store.filter(item => item.value.includes(query));
  }
};