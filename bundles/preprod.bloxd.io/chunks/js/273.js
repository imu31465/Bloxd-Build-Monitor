export const id = 273;
export const ids = [273];
export const modules = {
  39768: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      deviceLogFields: () => wk
    });
    var Xk = Ck(3288),
      Sk = Ck(946);

    function Tk(kk) {
      return "number" === typeof kk && Number.isFinite(kk) && kk > 0 ? String(kk) : "unknown"
    }

    function wk() {
      var kk;
      return {
        gpu: null !== (kk = (0, Sk.D)()) && void 0 !== kk ? kk : "unknown",
        deviceMemory: Tk((0, Xk.v)()),
        cores: Tk(navigator.hardwareConcurrency)
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);