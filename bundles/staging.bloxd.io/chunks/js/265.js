export const id = 265;
export const ids = [265];
export const modules = {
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