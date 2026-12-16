export const id = 264;
export const ids = [264, 265];
export const modules = {
  37987: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      logProfilePictureLayerFailure: () => uw
    });
    var Fw = Uw(1647),
      Dw = Uw(37991);

    function uw(ww, Pw, Uw, uw) {
      (0, Fw.logClientLineFromEveryPage)("profile picture layer failed to load", {
        site: "profilePicture",
        layer: ww,
        src: Pw,
        outcome: Uw,
        failures: String(uw),
        ...(0, Dw.deviceLogFields)()
      })
    }
  },
  37991: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      deviceLogFields: () => jw
    });
    var Fw = Uw(3135),
      Dw = Uw(997);

    function uw(ww) {
      return "number" === typeof ww && Number.isFinite(ww) && ww > 0 ? String(ww) : "unknown"
    }

    function jw() {
      var ww;
      return {
        gpu: null !== (ww = (0, Dw.v)()) && void 0 !== ww ? ww : "unknown",
        deviceMemory: uw((0, Fw.o)()),
        cores: uw(navigator.hardwareConcurrency)
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);