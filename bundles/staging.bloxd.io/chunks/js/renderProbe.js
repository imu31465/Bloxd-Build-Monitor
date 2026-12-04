export const id = 65;
export const ids = [65];
export const modules = {
  57494: (ss, Ms, qs) => {
    qs.d(Ms, {
      startRenderProbe: () => Xs
    });
    var Ps = qs(774),
      as = qs(5700),
      Ys = qs(4321),
      bs = qs(5861);
    const gs = 1e3,
      vs = 36e5,
      Fs = [{
        field: "decodeProbe",
        name: "decode probe"
      }, {
        field: "particleProbe",
        name: "particle probe"
      }];

    function zs(ss, Ms, qs) {
      var as, Ys;
      return `${ss}; ${qs?`os ${qs.os}, gpu ${null!==(as=qs.gpuFamily)&&void 0!==as?as:"unknown"} ${null!==(Ys=qs.gpuModel)&&void 0!==Ys?Ys:"unknown"}`:"device unknown"}, version ${Ps.b}; ${Ms}`
    }

    function Xs(ss) {
      var Ms;
      const qs = null !== (Ms = null === ss || void 0 === ss ? void 0 : ss.backend) && void 0 !== Ms ? Ms : "none";
      if ("webgl" !== qs) {
        const ss = (0, bs.d)();
        for (const {
            field: Ms
          }
          of Fs) delete ss[Ms];
        return void(0, Ys.k)("renderprobe", `decode and particle probes not run: the renderer is ${qs}, and they read WebGL2's draws`)
      }
      const Ps = (0, bs.d)();
      for (const {
          field: Xs,
          name: ds
        }
        of Fs)(0, bs.f)(Ps, Xs, ["1", "pending"], vs, gs).then((ss => {
        void 0 !== ss && (0, Ys.k)("renderprobe", zs(ds, ss, (0, as.d)(!1)))
      }))
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);