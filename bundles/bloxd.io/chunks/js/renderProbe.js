export const id = 71;
export const ids = [71];
export const modules = {
  56737: (UU, jU, eU) => {
    eU.d(jU, {
      startRenderProbe: () => uU
    });
    var nU = eU(785),
      FU = eU(6994),
      OU = eU(1731),
      pU = eU(7101);
    const KU = 1e3,
      TU = 36e5,
      wU = [{
        field: "decodeProbe",
        name: "decode probe"
      }, {
        field: "particleProbe",
        name: "particle probe"
      }];

    function qU(UU, jU, eU) {
      var FU, OU;
      return `${UU}; ${eU?`os ${eU.os}, gpu ${null!==(FU=eU.gpuFamily)&&void 0!==FU?FU:"unknown"} ${null!==(OU=eU.gpuModel)&&void 0!==OU?OU:"unknown"}`:"device unknown"}, version ${nU.b}; ${jU}`
    }

    function uU(UU) {
      var jU;
      const eU = null !== (jU = null === UU || void 0 === UU ? void 0 : UU.backend) && void 0 !== jU ? jU : "none";
      if ("webgl" !== eU) {
        const UU = (0, pU.d)();
        for (const {
            field: jU
          }
          of wU) delete UU[jU];
        return void(0, OU.h)("renderprobe", `decode and particle probes not run: the renderer is ${eU}, and they read WebGL2's draws`)
      }
      const nU = (0, pU.d)();
      for (const {
          field: uU,
          name: AU
        }
        of wU)(0, pU.e)(nU, uU, ["1", "pending"], TU, KU).then((UU => {
        void 0 !== UU && (0, OU.h)("renderprobe", qU(AU, UU, (0, FU.c)(!1)))
      }))
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);