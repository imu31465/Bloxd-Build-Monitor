export const id = 65;
export const ids = [65];
export const modules = {
  57480: (II, RI, sI) => {
    sI.d(RI, {
      startRenderProbe: () => AI
    });
    var WI = sI(747),
      QI = sI(5822),
      TI = sI(4371),
      eI = sI(6011);
    const gI = 1e3,
      MI = 36e5,
      OI = [{
        field: "decodeProbe",
        name: "decode probe"
      }, {
        field: "particleProbe",
        name: "particle probe"
      }];

    function lI(II, RI, sI) {
      var QI, TI;
      return `${II}; ${sI?`os ${sI.os}, gpu ${null!==(QI=sI.gpuFamily)&&void 0!==QI?QI:"unknown"} ${null!==(TI=sI.gpuModel)&&void 0!==TI?TI:"unknown"}`:"device unknown"}, version ${WI.e}; ${RI}`
    }

    function AI(II) {
      var RI;
      const sI = null !== (RI = null === II || void 0 === II ? void 0 : II.backend) && void 0 !== RI ? RI : "none";
      if ("webgl" !== sI) {
        const II = (0, eI.h)();
        for (const {
            field: RI
          }
          of OI) delete II[RI];
        return void(0, TI.o)("renderprobe", `decode and particle probes not run: the renderer is ${sI}, and they read WebGL2's draws`)
      }
      const WI = (0, eI.h)();
      for (const {
          field: AI,
          name: cI
        }
        of OI)(0, eI.l)(WI, AI, ["1", "pending"], MI, gI).then((II => {
        void 0 !== II && (0, TI.o)("renderprobe", lI(cI, II, (0, QI.d)(!1)))
      }))
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);