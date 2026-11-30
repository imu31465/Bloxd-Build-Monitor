export const id = 60;
export const ids = [60];
export const modules = {
  55422: (ss, Qs, fs) => {
    fs.d(Qs, {
      startRenderProbe: () => Hs
    });
    var Ts = fs(649),
      ws = fs(5397),
      Ds = fs(4071),
      Ks = fs(5564);
    const ls = 1e3,
      Fs = 36e5,
      vs = [{
        field: "decodeProbe",
        name: "decode probe"
      }, {
        field: "particleProbe",
        name: "particle probe"
      }];

    function Us(ss, Qs, fs) {
      var ws, Ds;
      return `${ss}; ${fs?`os ${fs.os}, gpu ${null!==(ws=fs.gpuFamily)&&void 0!==ws?ws:"unknown"} ${null!==(Ds=fs.gpuModel)&&void 0!==Ds?Ds:"unknown"}`:"device unknown"}, version ${Ts.d}; ${Qs}`
    }

    function Hs(ss) {
      var Qs;
      const fs = null !== (Qs = null === ss || void 0 === ss ? void 0 : ss.backend) && void 0 !== Qs ? Qs : "none";
      if ("webgl" !== fs) {
        const ss = (0, Ks.g)();
        for (const {
            field: Qs
          }
          of vs) delete ss[Qs];
        return void(0, Ds.j)("renderprobe", `decode and particle probes not run: the renderer is ${fs}, and they read WebGL2's draws`)
      }
      const Ts = (0, Ks.g)();
      for (const {
          field: Hs,
          name: as
        }
        of vs)(0, Ks.i)(Ts, Hs, ["1", "pending"], Fs, ls).then((ss => {
        void 0 !== ss && (0, Ds.j)("renderprobe", Us(as, ss, (0, ws.c)(!1)))
      }))
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);