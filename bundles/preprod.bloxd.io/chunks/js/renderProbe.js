export const id = 65;
export const ids = [65];
export const modules = {
  57440: (FF, cF, IF) => {
    IF.d(cF, {
      startRenderProbe: () => GF
    });
    var KF = IF(750),
      sF = IF(5672),
      AF = IF(4290),
      uF = IF(5839);
    const iF = 1e3,
      bF = 36e5,
      oF = [{
        field: "decodeProbe",
        name: "decode probe"
      }, {
        field: "particleProbe",
        name: "particle probe"
      }];

    function rF(FF, cF, IF) {
      var sF, AF;
      return `${FF}; ${IF?`os ${IF.os}, gpu ${null!==(sF=IF.gpuFamily)&&void 0!==sF?sF:"unknown"} ${null!==(AF=IF.gpuModel)&&void 0!==AF?AF:"unknown"}`:"device unknown"}, version ${KF.e}; ${cF}`
    }

    function GF(FF) {
      var cF;
      const IF = null !== (cF = null === FF || void 0 === FF ? void 0 : FF.backend) && void 0 !== cF ? cF : "none";
      if ("webgl" !== IF) {
        const FF = (0, uF.e)();
        for (const {
            field: cF
          }
          of oF) delete FF[cF];
        return void(0, AF.i)("renderprobe", `decode and particle probes not run: the renderer is ${IF}, and they read WebGL2's draws`)
      }
      const KF = (0, uF.e)();
      for (const {
          field: GF,
          name: kF
        }
        of oF)(0, uF.i)(KF, GF, ["1", "pending"], bF, iF).then((FF => {
        void 0 !== FF && (0, AF.i)("renderprobe", rF(kF, FF, (0, sF.e)(!1)))
      }))
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);