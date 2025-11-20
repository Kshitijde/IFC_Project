// label.js

const INTEGRITY_ORDER = ["third-party", "trusted"];

export class Label {
  constructor(secrecy = [], integrity = []) {
    this.secrecy = new Set(secrecy);
    this.integrity = new Set(integrity);
  }

  // L1 → L2 if secrecy(L2) ⊇ secrecy(L1) and integrity(L1) ⊇ integrity(L2)
  canFlowTo(target) {
    const secrecyOK = [...this.secrecy].every(s => target.secrecy.has(s));
    const integrityOK = [...target.integrity].every(t =>
      [...this.integrity].some(s => INTEGRITY_ORDER.indexOf(s) >= INTEGRITY_ORDER.indexOf(t))
    );
        // i => this.integrity.has(i));
    return secrecyOK && integrityOK;
  }

  // Join operation: merges secrecy (union) and reduces integrity (intersection)
  static join(l1, l2) {
    return new Label(
      [...new Set([...l1.secrecy, ...l2.secrecy])],
      [...new Set([...l1.integrity].filter(i => l2.integrity.has(i)))]
    );
  }

  toString() {
    return `{S:[${[...this.secrecy].join(",")}], I:[${[...this.integrity].join(",")}]}`;
  }
}
