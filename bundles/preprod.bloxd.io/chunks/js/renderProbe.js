export const id = 62;
export const ids = [62];
export const modules = {
  56027: (FF, jF, pF) => {
    pF.d(jF, {
      startRenderProbe: () => qF
    });
    var HF = pF(657),
      oF = pF(5488),
      vF = pF(4155),
      WF = pF(5666);
    const tF = 1e3,
      KF = 36e5,
      zF = [{
        field: "decodeProbe",
        name: "decode probe"
      }, {
        field: "particleProbe",
        name: "particle probe"
      }];

    function CF(FF, jF, pF) {
      var oF, vF;
      return `${FF}; ${pF?`os ${pF.os}, gpu ${null!==(oF=pF.gpuFamily)&&void 0!==oF?oF:"unknown"} ${null!==(vF=pF.gpuModel)&&void 0!==vF?vF:"unknown"}`:"device unknown"}, version ${HF.e}; ${jF}`
    }

    function qF(FF) {
      var jF;
      const pF = null !== (jF = null === FF || void 0 === FF ? void 0 : FF.backend) && void 0 !== jF ? jF : "none";
      if ("webgl" !== pF) {
        const FF = (0, WF.g)();
        for (const {
            field: jF
          }
          of zF) delete FF[jF];
        return void(0, vF.m)("renderprobe", `decode and particle probes not run: the renderer is ${pF}, and they read WebGL2's draws`)
      }
      const HF = (0, WF.g)();
      for (const {
          field: qF,
          name: gF
        }
        of zF)(0, WF.j)(HF, qF, ["1", "pending"], KF, tF).then((FF => {
        void 0 !== FF && (0, vF.m)("renderprobe", CF(gF, FF, (0, oF.e)(!1)))
      }))
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);