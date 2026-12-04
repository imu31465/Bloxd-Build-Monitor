export const id = 65;
export const ids = [65];
export const modules = {
  57502: (ss, ds, xs) => {
    xs.d(ds, {
      startRenderProbe: () => Ns
    });
    var fs = xs(750),
      Bs = xs(5731),
      Gs = xs(4348),
      Ys = xs(5916);
    const Xs = 1e3,
      rs = 36e5,
      Es = [{
        field: "decodeProbe",
        name: "decode probe"
      }, {
        field: "particleProbe",
        name: "particle probe"
      }];

    function qs(ss, ds, xs) {
      var Bs, Gs;
      return `${ss}; ${xs?`os ${xs.os}, gpu ${null!==(Bs=xs.gpuFamily)&&void 0!==Bs?Bs:"unknown"} ${null!==(Gs=xs.gpuModel)&&void 0!==Gs?Gs:"unknown"}`:"device unknown"}, version ${fs.b}; ${ds}`
    }

    function Ns(ss) {
      var ds;
      const xs = null !== (ds = null === ss || void 0 === ss ? void 0 : ss.backend) && void 0 !== ds ? ds : "none";
      if ("webgl" !== xs) {
        const ss = (0, Ys.f)();
        for (const {
            field: ds
          }
          of Es) delete ss[ds];
        return void(0, Gs.k)("renderprobe", `decode and particle probes not run: the renderer is ${xs}, and they read WebGL2's draws`)
      }
      const fs = (0, Ys.f)();
      for (const {
          field: Ns,
          name: Ks
        }
        of Es)(0, Ys.h)(fs, Ns, ["1", "pending"], rs, Xs).then((ss => {
        void 0 !== ss && (0, Gs.k)("renderprobe", qs(Ks, ss, (0, Bs.e)(!1)))
      }))
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);