export const id = 60;
export const ids = [60];
export const modules = {
  55448: (CC, DC, lC) => {
    lC.d(DC, {
      startRenderProbe: () => cC
    });
    var oC = lC(710),
      aC = lC(5401),
      PC = lC(4101),
      AC = lC(5569);
    const KC = 1e3,
      LC = 36e5,
      vC = [{
        field: "decodeProbe",
        name: "decode probe"
      }, {
        field: "particleProbe",
        name: "particle probe"
      }];

    function bC(CC, DC, lC) {
      var aC, PC;
      return `${CC}; ${lC?`os ${lC.os}, gpu ${null!==(aC=lC.gpuFamily)&&void 0!==aC?aC:"unknown"} ${null!==(PC=lC.gpuModel)&&void 0!==PC?PC:"unknown"}`:"device unknown"}, version ${oC.c}; ${DC}`
    }

    function cC(CC) {
      var DC;
      const lC = null !== (DC = null === CC || void 0 === CC ? void 0 : CC.backend) && void 0 !== DC ? DC : "none";
      if ("webgl" !== lC) {
        const CC = (0, AC.e)();
        for (const {
            field: DC
          }
          of vC) delete CC[DC];
        return void(0, PC.m)("renderprobe", `decode and particle probes not run: the renderer is ${lC}, and they read WebGL2's draws`)
      }
      const oC = (0, AC.e)();
      for (const {
          field: cC,
          name: hC
        }
        of vC)(0, AC.f)(oC, cC, ["1", "pending"], LC, KC).then((CC => {
        void 0 !== CC && (0, PC.m)("renderprobe", bC(hC, CC, (0, aC.c)(!1)))
      }))
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);