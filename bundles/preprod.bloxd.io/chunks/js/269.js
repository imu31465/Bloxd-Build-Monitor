export const id = 269;
export const ids = [269];
export const modules = {
  38442: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      deviceLogFields: () => IO
    });
    var TO = MO(3096),
      SO = MO(901);

    function HO(OO) {
      return "number" === typeof OO && Number.isFinite(OO) && OO > 0 ? String(OO) : "unknown"
    }

    function IO() {
      var OO;
      return {
        gpu: null !== (OO = (0, SO.u)()) && void 0 !== OO ? OO : "unknown",
        deviceMemory: HO((0, TO.t)()),
        cores: HO(navigator.hardwareConcurrency)
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);