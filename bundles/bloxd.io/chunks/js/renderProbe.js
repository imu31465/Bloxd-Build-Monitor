export const id = 65;
export const ids = [65];
export const modules = {
  57469: (ss, Cs, ts) => {
    ts.d(Cs, {
      startRenderProbe: () => xs
    });
    var ks = ts(715),
      os = ts(5788),
      Es = ts(4391),
      Ps = ts(5950);
    const Os = 1e3,
      zs = 36e5,
      hs = [{
        field: "decodeProbe",
        name: "decode probe"
      }, {
        field: "particleProbe",
        name: "particle probe"
      }];

    function ps(ss, Cs, ts) {
      var os, Es;
      return `${ss}; ${ts?`os ${ts.os}, gpu ${null!==(os=ts.gpuFamily)&&void 0!==os?os:"unknown"} ${null!==(Es=ts.gpuModel)&&void 0!==Es?Es:"unknown"}`:"device unknown"}, version ${ks.e}; ${Cs}`
    }

    function xs(ss) {
      var Cs;
      const ts = null !== (Cs = null === ss || void 0 === ss ? void 0 : ss.backend) && void 0 !== Cs ? Cs : "none";
      if ("webgl" !== ts) {
        const ss = (0, Ps.d)();
        for (const {
            field: Cs
          }
          of hs) delete ss[Cs];
        return void(0, Es.k)("renderprobe", `decode and particle probes not run: the renderer is ${ts}, and they read WebGL2's draws`)
      }
      const ks = (0, Ps.d)();
      for (const {
          field: xs,
          name: Ds
        }
        of hs)(0, Ps.e)(ks, xs, ["1", "pending"], zs, Os).then((ss => {
        void 0 !== ss && (0, Es.k)("renderprobe", ps(Ds, ss, (0, os.b)(!1)))
      }))
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);