export const id = 264;
export const ids = [264];
export const modules = {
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