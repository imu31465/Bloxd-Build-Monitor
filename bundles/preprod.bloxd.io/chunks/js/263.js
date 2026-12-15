export const id = 263;
export const ids = [263, 264];
export const modules = {
  38012: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      logProfilePictureLayerFailure: () => UD
    });
    var kD = FD(1585),
      sD = FD(38014);

    function UD(DD, JD, FD, UD) {
      (0, kD.logClientLineFromEveryPage)("profile picture layer failed to load", {
        site: "profilePicture",
        layer: DD,
        src: JD,
        outcome: FD,
        failures: String(UD),
        ...(0, sD.deviceLogFields)()
      })
    }
  },
  38014: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      deviceLogFields: () => xD
    });
    var kD = FD(3132),
      sD = FD(905);

    function UD(DD) {
      return "number" === typeof DD && Number.isFinite(DD) && DD > 0 ? String(DD) : "unknown"
    }

    function xD() {
      var DD;
      return {
        gpu: null !== (DD = (0, sD.v)()) && void 0 !== DD ? DD : "unknown",
        deviceMemory: UD((0, kD.w)()),
        cores: UD(navigator.hardwareConcurrency)
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);