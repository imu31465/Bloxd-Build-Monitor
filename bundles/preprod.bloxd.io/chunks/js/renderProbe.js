export const id = 66;
export const ids = [66];
export const modules = {
  54382: (TT, wT, NT) => {
    NT.d(wT, {
      startRenderProbe: () => hT
    });
    var dT = NT(732),
      yT = NT(6356),
      rT = NT(1608),
      xT = NT(6457);
    const YT = 1e3,
      GT = 36e5,
      oT = [{
        field: "decodeProbe",
        name: "decode probe"
      }, {
        field: "particleProbe",
        name: "particle probe"
      }];

    function VT(TT, wT, NT) {
      var yT, rT;
      return `${TT}; ${NT?`os ${NT.os}, gpu ${null!==(yT=NT.gpuFamily)&&void 0!==yT?yT:"unknown"} ${null!==(rT=NT.gpuModel)&&void 0!==rT?rT:"unknown"}`:"device unknown"}, version ${dT.c}; ${wT}`
    }

    function hT(TT) {
      var wT;
      const NT = null !== (wT = null === TT || void 0 === TT ? void 0 : TT.backend) && void 0 !== wT ? wT : "none";
      if ("webgl" !== NT) {
        const TT = (0, xT.g)();
        for (const {
            field: wT
          }
          of oT) delete TT[wT];
        return void(0, rT.h)("renderprobe", `decode and particle probes not run: the renderer is ${NT}, and they read WebGL2's draws`)
      }
      const dT = (0, xT.g)();
      for (const {
          field: hT,
          name: mT
        }
        of oT)(0, xT.i)(dT, hT, ["1", "pending"], GT, YT).then((TT => {
        void 0 !== TT && (0, rT.h)("renderprobe", VT(mT, TT, (0, yT.b)(!1)))
      }))
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);