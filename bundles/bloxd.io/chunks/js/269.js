export const id = 269;
export const ids = [269];
export const modules = {
  38851: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      deviceLogFields: () => pU
    });
    var nU = eU(3214),
      FU = eU(977);

    function OU(UU) {
      return "number" === typeof UU && Number.isFinite(UU) && UU > 0 ? String(UU) : "unknown"
    }

    function pU() {
      var UU;
      return {
        gpu: null !== (UU = (0, FU.y)()) && void 0 !== UU ? UU : "unknown",
        deviceMemory: OU((0, nU.p)()),
        cores: OU(navigator.hardwareConcurrency)
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);