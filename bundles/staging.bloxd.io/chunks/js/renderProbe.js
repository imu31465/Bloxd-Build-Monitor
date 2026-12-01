export const id = 62;
export const ids = [62];
export const modules = {
  55854: (rr, Lr, tr) => {
    tr.d(Lr, {
      startRenderProbe: () => Nr
    });
    var pr = tr(677),
      sr = tr(5462),
      Kr = tr(4217),
      Cr = tr(5641);
    const br = 1e3,
      kr = 36e5,
      Sr = [{
        field: "decodeProbe",
        name: "decode probe"
      }, {
        field: "particleProbe",
        name: "particle probe"
      }];

    function Rr(rr, Lr, tr) {
      var sr, Kr;
      return `${rr}; ${tr?`os ${tr.os}, gpu ${null!==(sr=tr.gpuFamily)&&void 0!==sr?sr:"unknown"} ${null!==(Kr=tr.gpuModel)&&void 0!==Kr?Kr:"unknown"}`:"device unknown"}, version ${pr.c}; ${Lr}`
    }

    function Nr(rr) {
      var Lr;
      const tr = null !== (Lr = null === rr || void 0 === rr ? void 0 : rr.backend) && void 0 !== Lr ? Lr : "none";
      if ("webgl" !== tr) {
        const rr = (0, Cr.e)();
        for (const {
            field: Lr
          }
          of Sr) delete rr[Lr];
        return void(0, Kr.o)("renderprobe", `decode and particle probes not run: the renderer is ${tr}, and they read WebGL2's draws`)
      }
      const pr = (0, Cr.e)();
      for (const {
          field: Nr,
          name: yr
        }
        of Sr)(0, Cr.f)(pr, Nr, ["1", "pending"], kr, br).then((rr => {
        void 0 !== rr && (0, Kr.o)("renderprobe", Rr(yr, rr, (0, sr.e)(!1)))
      }))
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);