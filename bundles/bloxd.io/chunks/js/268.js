export const id = 268;
export const ids = [268, 269];
export const modules = {
  38845: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      logProfilePictureLayerFailure: () => OU
    });
    var nU = eU(1686),
      FU = eU(38851);

    function OU(UU, jU, eU, OU) {
      (0, nU.logClientLineFromEveryPage)("profile picture layer failed to load", {
        site: "profilePicture",
        layer: UU,
        src: jU,
        outcome: eU,
        failures: String(OU),
        ...(0, FU.deviceLogFields)()
      })
    }
  },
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