export const id = 66;
export const ids = [66];
export const modules = {
  54241: (rr, Wr, or) => {
    or.d(Wr, {
      startRenderProbe: () => nr
    });
    var mr = or(705),
      xr = or(6169),
      Vr = or(2763),
      Zr = or(6254);
    const dr = 1e3,
      Rr = 36e5,
      gr = [{
        field: "decodeProbe",
        name: "decode probe"
      }, {
        field: "particleProbe",
        name: "particle probe"
      }];

    function Xr(rr, Wr, or) {
      var xr, Vr;
      return `${rr}; ${or?`os ${or.os}, gpu ${null!==(xr=or.gpuFamily)&&void 0!==xr?xr:"unknown"} ${null!==(Vr=or.gpuModel)&&void 0!==Vr?Vr:"unknown"}`:"device unknown"}, version ${mr.b}; ${Wr}`
    }

    function nr(rr) {
      var Wr;
      const or = null !== (Wr = null === rr || void 0 === rr ? void 0 : rr.backend) && void 0 !== Wr ? Wr : "none";
      if ("webgl" !== or) {
        const rr = (0, Zr.e)();
        for (const {
            field: Wr
          }
          of gr) delete rr[Wr];
        return void(0, Vr.k)("renderprobe", `decode and particle probes not run: the renderer is ${or}, and they read WebGL2's draws`)
      }
      const mr = (0, Zr.e)();
      for (const {
          field: nr,
          name: Sr
        }
        of gr)(0, Zr.h)(mr, nr, ["1", "pending"], Rr, dr).then((rr => {
        void 0 !== rr && (0, Vr.k)("renderprobe", Xr(Sr, rr, (0, xr.c)(!1)))
      }))
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);