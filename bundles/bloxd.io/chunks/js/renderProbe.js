export const id = 65;
export const ids = [65];
export const modules = {
  58372: (ee, Qe, je) => {
    je.d(Qe, {
      startRenderProbe: () => Ke
    });
    var le = je(742),
      Me = je(5945),
      ae = je(4462),
      Re = je(6138);
    const ne = 1e3,
      Ye = 36e5,
      re = [{
        field: "decodeProbe",
        name: "decode probe"
      }, {
        field: "particleProbe",
        name: "particle probe"
      }];

    function oe(ee, Qe, je) {
      var Me, ae;
      return `${ee}; ${je?`os ${je.os}, gpu ${null!==(Me=je.gpuFamily)&&void 0!==Me?Me:"unknown"} ${null!==(ae=je.gpuModel)&&void 0!==ae?ae:"unknown"}`:"device unknown"}, version ${le.b}; ${Qe}`
    }

    function Ke(ee) {
      var Qe;
      const je = null !== (Qe = null === ee || void 0 === ee ? void 0 : ee.backend) && void 0 !== Qe ? Qe : "none";
      if ("webgl" !== je) {
        const ee = (0, Re.f)();
        for (const {
            field: Qe
          }
          of re) delete ee[Qe];
        return void(0, ae.p)("renderprobe", `decode and particle probes not run: the renderer is ${je}, and they read WebGL2's draws`)
      }
      const le = (0, Re.f)();
      for (const {
          field: Ke,
          name: ie
        }
        of re)(0, Re.h)(le, Ke, ["1", "pending"], Ye, ne).then((ee => {
        void 0 !== ee && (0, ae.p)("renderprobe", oe(ie, ee, (0, Me.e)(!1)))
      }))
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);