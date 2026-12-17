export const id = 268;
export const ids = [268, 269];
export const modules = {
  38439: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      logProfilePictureLayerFailure: () => HO
    });
    var TO = MO(1627),
      SO = MO(38442);

    function HO(OO, DO, MO, HO) {
      (0, TO.logClientLineFromEveryPage)("profile picture layer failed to load", {
        site: "profilePicture",
        layer: OO,
        src: DO,
        outcome: MO,
        failures: String(HO),
        ...(0, SO.deviceLogFields)()
      })
    }
  },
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