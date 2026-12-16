export const id = 264;
export const ids = [264, 265];
export const modules = {
  38311: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      logProfilePictureLayerFailure: () => mI
    });
    var pI = iI(1696),
      rI = iI(38317);

    function mI(II, JI, iI, mI) {
      (0, pI.logClientLineFromEveryPage)("profile picture layer failed to load", {
        site: "profilePicture",
        layer: II,
        src: JI,
        outcome: iI,
        failures: String(mI),
        ...(0, rI.deviceLogFields)()
      })
    }
  },
  38317: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      deviceLogFields: () => EI
    });
    var pI = iI(3174),
      rI = iI(991);

    function mI(II) {
      return "number" === typeof II && Number.isFinite(II) && II > 0 ? String(II) : "unknown"
    }

    function EI() {
      var II;
      return {
        gpu: null !== (II = (0, rI.r)()) && void 0 !== II ? II : "unknown",
        deviceMemory: mI((0, pI.v)()),
        cores: mI(navigator.hardwareConcurrency)
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);