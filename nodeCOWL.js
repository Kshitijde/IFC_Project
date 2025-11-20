// // nodeCOWL.js
// import fs from "fs";
// import yaml from "js-yaml";
// import { Label } from "./label.js";

// const policy = yaml.load(fs.readFileSync("./labels.yaml", "utf8")).modules;

// export class NodeCOWL {
//   constructor() {
//     this.modules = new Map();
//   }

//   register(name, mod) {
//     const pol = policy[name];
//     if (!pol) throw new Error(`No policy defined for module: ${name}`);
//     const label = new Label(pol.secrecy, pol.integrity);
//     this.modules.set(name, { module: mod, label });
//     console.log(`📦 Registered ${name} with label ${label.toString()}`);
//   }

//   get(name) {
//     return this.modules.get(name);
//   }

//   // Core IFC enforcement: from → to
//   send(fromName, toName, data) {
//     const from = this.get(fromName);
//     const to = this.get(toName);
//     if (!from || !to) throw new Error("Invalid module name");

//     // 🔧 Convert plain objects to Label instances if necessary
//     const normalize = (obj) => (obj instanceof Label ? obj : new Label(obj.secrecy, obj.integrity));

//     const fromLabel = normalize(from.label);
//     const toLabel = normalize(to.label);
//     const dataLabel = data.label ? normalize(data.label) : fromLabel;

//     // Compute effective label
//     const combinedLabel = Label.join(fromLabel, dataLabel);

//     if (!combinedLabel.canFlowTo(toLabel)) {
//     throw new Error(`❌ Flow violation: ${fromName} (${combinedLabel}) → ${toName} (${toLabel})`);
//     }

//     console.log(`✅ Safe flow: ${fromName} → ${toName}`);
//     console.log(`↗ Effective label during transfer: ${combinedLabel.toString()}`);
//     return to.module.receive(data);

//   }
// }
import fs from "fs";
import yaml from "js-yaml";
import { Label } from "./label.js";

const policy = yaml.load(fs.readFileSync("./labels.yaml", "utf8")).modules;

export class NodeCOWL {
  constructor() {
    this.modules = new Map();
  }

  register(name, mod) {
    const pol = policy[name];
    if (!pol) throw new Error(`No policy defined for ${name}`);
    const label = new Label(pol.secrecy, pol.integrity);
    this.modules.set(name, { module: mod, label });
    console.log(`📦 Registered ${name} with label {S:${[...label.secrecy]}, I:${[...label.integrity]}}`);
  }

  get(name) {
    return this.modules.get(name);
  }

  checkFlow(fromName, toName, dataLabel) {
    const from = this.get(fromName);
    const to = this.get(toName);
    const combined = Label.join(from.label, dataLabel);
    if (!combined.canFlowTo(to.label)) {
      throw new Error(`❌ Flow violation: ${fromName} (${JSON.stringify([...combined.secrecy])}) → ${toName}`);
    }
    console.log(`✅ Safe flow: ${fromName} → ${toName}`);
  }
}
