import { Label } from "./label.js";

export function secureImport(cowl, callerName, calleeName, moduleObj) {
  const caller = cowl.get(callerName);
  const callee = cowl.get(calleeName);

  return new Proxy(moduleObj, {
    get(target, prop) {
      const original = target[prop];
      if (typeof original !== "function") return original;

      return (...args) => {
        const labeledArg = args.find(a => a?.label);
        const argLabel = labeledArg
          ? new Label(labeledArg.label.secrecy, labeledArg.label.integrity)
          : caller.label;

        cowl.checkFlow(callerName, calleeName, argLabel);
        return original(...args);
      };
    }
  });
}
