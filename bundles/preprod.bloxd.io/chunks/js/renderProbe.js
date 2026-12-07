export const id = 65;
export const ids = [65];
export const modules = {
  58208: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      startRenderProbe: () => Fb
    });
    var Yb = Qb(753),
      Vb = Qb(5915),
      Hb = Qb(4419),
      Sb = Qb(6080);
    const rb = 1e3,
      fb = 36e5,
      mb = [{
        field: "decodeProbe",
        name: "decode probe"
      }, {
        field: "particleProbe",
        name: "particle probe"
      }];

    function Ab(bb, Lb, Qb) {
      var Vb, Hb;
      return `${bb}; ${Qb?`os ${Qb.os}, gpu ${null!==(Vb=Qb.gpuFamily)&&void 0!==Vb?Vb:"unknown"} ${null!==(Hb=Qb.gpuModel)&&void 0!==Hb?Hb:"unknown"}`:"device unknown"}, version ${Yb.e}; ${Lb}`
    }

    function Fb(bb) {
      var Lb;
      const Qb = null !== (Lb = null === bb || void 0 === bb ? void 0 : bb.backend) && void 0 !== Lb ? Lb : "none";
      if ("webgl" !== Qb) {
        const bb = (0, Sb.e)();
        for (const {
            field: Lb
          }
          of mb) delete bb[Lb];
        return void(0, Hb.j)("renderprobe", `decode and particle probes not run: the renderer is ${Qb}, and they read WebGL2's draws`)
      }
      const Yb = (0, Sb.e)();
      for (const {
          field: Fb,
          name: wb
        }
        of mb)(0, Sb.h)(Yb, Fb, ["1", "pending"], fb, rb).then((bb => {
        void 0 !== bb && (0, Hb.j)("renderprobe", Ab(wb, bb, (0, Vb.c)(!1)))
      }))
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);