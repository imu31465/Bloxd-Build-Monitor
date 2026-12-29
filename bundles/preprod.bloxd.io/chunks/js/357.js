export const id = 357;
export const ids = [357];
export const modules = {
  46014: (kk, ek, Ck) => {
    Ck.d(ek, {
      reportOffGameLoss: () => Qk
    });
    var Xk = Ck(2554),
      Sk = Ck(7577),
      Tk = Ck(7568),
      wk = Ck(34),
      ik = Ck(1227),
      Gk = Ck(6897),
      Vk = Ck(2534),
      Yk = Ck(946);
    const dk = 5,
      uk = "offGameLosses";
    const Kk = {
      rust_webgpu: "WebGPU",
      rust_webgl2: "WebGL",
      rust_webgl1: "older WebGL"
    };

    function Qk(kk) {
      var ek;
      const Ck = (0, ik.u)(),
        Tk = function() {
          const kk = wk.g.getItem(uk);
          return "string" === typeof(null === kk || void 0 === kk ? void 0 : kk.visit) && "number" === typeof kk.losses ? {
            visit: kk.visit,
            losses: kk.losses
          } : null
        }(),
        Qk = "lost" === kk.what,
        Pk = Qk ? Ck : null !== (ek = null === Tk || void 0 === Tk ? void 0 : Tk.visit) && void 0 !== ek ? ek : null;
      if (null === Pk) return;
      const xk = ((null === Tk || void 0 === Tk ? void 0 : Tk.visit) === Pk ? Tk.losses : 0) + (Qk ? 1 : 0);
      if (Qk && wk.g.setItem(uk, {
          visit: Pk,
          losses: xk
        }), xk > dk) return;
      const ck = Pk === Ck ? null : Pk,
        Ak = ek => {
          var Ck;
          const Xk = {
            gpuFamily: null !== (Ck = (0, Yk.h)()) && void 0 !== Ck ? Ck : "",
            lossCause: Jk(kk)
          };
          (0, Vk.reportClientError)("render_lost", function(kk) {
            const ek = null === kk.backend ? "3D graphics" : Kk[kk.backend],
              Ck = "lost" === kk.what && "hidden" === kk.page ? ", page hidden" : "";
            return `${ek} ${kk.what} ${"home"===kk.place?"at home":"on the loading screen"}${Ck}${!0===kk.idle?", tab idle":""}${(0,Gk.e)()}${(0,Gk.p)()}`
          }(kk), `offgame_${kk.place}_${ek}_n${xk}`, !1, 1 / 0, {
            context: Xk
          }, ck)
        };
      Qk ? Ak("lost") : (0, Xk.d)((() => {
        Ak(`restored_${(0,Sk.p)(kk.afterMs)}`)
      }))
    }

    function Jk(kk) {
      return "lost" === kk.what && void 0 !== kk.browserMessage ? (0, Tk.o)(!1, kk.browserMessage, "destroyed" === kk.reason) : ""
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);