// src/mute-lock.ts
var descriptor = Object.getOwnPropertyDescriptor(HTMLMediaElement.prototype, "muted");
if (descriptor?.get && descriptor.set) {
  const read = descriptor.get;
  const write = descriptor.set;
  Object.defineProperty(HTMLMediaElement.prototype, "muted", {
    configurable: true,
    enumerable: descriptor.enumerable,
    get() {
      return read.call(this);
    },
    set(value) {
      const locked = this.dataset?.customMuteLock === "on" && this.dataset?.customMuteAllow !== "on";
      if (locked) return;
      write.call(this, value);
    }
  });
}
