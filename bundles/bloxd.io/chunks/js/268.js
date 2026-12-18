export const id = 268;
export const ids = [268, 269];
export const modules = {
  38375: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      logProfilePictureLayerFailure: () => ye
    });
    var Me = Ne(1670),
      qe = Ne(38380);

    function ye(ee, Pe, Ne, ye) {
      (0, Me.logClientLineFromEveryPage)("profile picture layer failed to load", {
        site: "profilePicture",
        layer: ee,
        src: Pe,
        outcome: Ne,
        failures: String(ye),
        ...(0, qe.deviceLogFields)()
      })
    }
  },
  38380: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      deviceLogFields: () => Ye
    });
    var Me = Ne(3149),
      qe = Ne(961);

    function ye(ee) {
      return "number" === typeof ee && Number.isFinite(ee) && ee > 0 ? String(ee) : "unknown"
    }

    function Ye() {
      var ee;
      return {
        gpu: null !== (ee = (0, qe.A)()) && void 0 !== ee ? ee : "unknown",
        deviceMemory: ye((0, Me.u)()),
        cores: ye(navigator.hardwareConcurrency)
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);