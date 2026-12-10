export const id = 65;
export const ids = [65];
export const modules = {
  58468: (ss, ws, Gs) => {
    Gs.d(ws, {
      startRenderProbe: () => Us
    });
    var us = Gs(710),
      ns = Gs(6140),
      cs = Gs(2745),
      Es = Gs(6319);
    const Ks = 1e3,
      bs = 36e5,
      os = [{
        field: "decodeProbe",
        name: "decode probe"
      }, {
        field: "particleProbe",
        name: "particle probe"
      }];

    function Zs(ss, ws, Gs) {
      var ns, cs;
      return `${ss}; ${Gs?`os ${Gs.os}, gpu ${null!==(ns=Gs.gpuFamily)&&void 0!==ns?ns:"unknown"} ${null!==(cs=Gs.gpuModel)&&void 0!==cs?cs:"unknown"}`:"device unknown"}, version ${us.e}; ${ws}`
    }

    function Us(ss) {
      var ws;
      const Gs = null !== (ws = null === ss || void 0 === ss ? void 0 : ss.backend) && void 0 !== ws ? ws : "none";
      if ("webgl" !== Gs) {
        const ss = (0, Es.f)();
        for (const {
            field: ws
          }
          of os) delete ss[ws];
        return void(0, cs.l)("renderprobe", `decode and particle probes not run: the renderer is ${Gs}, and they read WebGL2's draws`)
      }
      const us = (0, Es.f)();
      for (const {
          field: Us,
          name: Ps
        }
        of os)(0, Es.g)(us, Us, ["1", "pending"], bs, Ks).then((ss => {
        void 0 !== ss && (0, cs.l)("renderprobe", Zs(Ps, ss, (0, ns.e)(!1)))
      }))
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);