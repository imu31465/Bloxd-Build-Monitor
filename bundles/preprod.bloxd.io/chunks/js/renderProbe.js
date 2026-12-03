export const id = 65;
export const ids = [65];
export const modules = {
  57667: (UU, uU, FU) => {
    FU.d(uU, {
      startRenderProbe: () => oU
    });
    var tU = FU(726),
      aU = FU(5871),
      gU = FU(4437),
      pU = FU(6025);
    const nU = 1e3,
      NU = 36e5,
      dU = [{
        field: "decodeProbe",
        name: "decode probe"
      }, {
        field: "particleProbe",
        name: "particle probe"
      }];

    function AU(UU, uU, FU) {
      var aU, gU;
      return `${UU}; ${FU?`os ${FU.os}, gpu ${null!==(aU=FU.gpuFamily)&&void 0!==aU?aU:"unknown"} ${null!==(gU=FU.gpuModel)&&void 0!==gU?gU:"unknown"}`:"device unknown"}, version ${tU.c}; ${uU}`
    }

    function oU(UU) {
      var uU;
      const FU = null !== (uU = null === UU || void 0 === UU ? void 0 : UU.backend) && void 0 !== uU ? uU : "none";
      if ("webgl" !== FU) {
        const UU = (0, pU.f)();
        for (const {
            field: uU
          }
          of dU) delete UU[uU];
        return void(0, gU.l)("renderprobe", `decode and particle probes not run: the renderer is ${FU}, and they read WebGL2's draws`)
      }
      const tU = (0, pU.f)();
      for (const {
          field: oU,
          name: WU
        }
        of dU)(0, pU.i)(tU, oU, ["1", "pending"], NU, nU).then((UU => {
        void 0 !== UU && (0, gU.l)("renderprobe", AU(WU, UU, (0, aU.d)(!1)))
      }))
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);