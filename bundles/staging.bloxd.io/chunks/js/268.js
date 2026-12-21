export const id = 268;
export const ids = [268, 269];
export const modules = {
  38580: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      logProfilePictureLayerFailure: () => Qk
    });
    var rk = jk(1671),
      Yk = jk(38587);

    function Qk(kk, Rk, jk, Qk) {
      (0, rk.logClientLineFromEveryPage)("profile picture layer failed to load", {
        site: "profilePicture",
        layer: kk,
        src: Rk,
        outcome: jk,
        failures: String(Qk),
        ...(0, Yk.deviceLogFields)()
      })
    }
  },
  38587: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      deviceLogFields: () => wk
    });
    var rk = jk(3125),
      Yk = jk(975);

    function Qk(kk) {
      return "number" === typeof kk && Number.isFinite(kk) && kk > 0 ? String(kk) : "unknown"
    }

    function wk() {
      var kk;
      return {
        gpu: null !== (kk = (0, Yk.w)()) && void 0 !== kk ? kk : "unknown",
        deviceMemory: Qk((0, rk.q)()),
        cores: Qk(navigator.hardwareConcurrency)
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);