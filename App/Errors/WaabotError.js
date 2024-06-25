class WaabotError extends Error {
  constructor(message) {
    super(message);
    this.name = 'WaabotError';
  }
}

export default WaabotError;