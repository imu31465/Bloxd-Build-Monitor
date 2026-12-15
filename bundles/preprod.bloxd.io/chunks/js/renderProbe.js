export const id = 69;
export const ids = [69];
export const modules = {
  56479: (DD, JD, FD) => {
    FD.d(JD, {
      startRenderProbe: () => jD
    });
    var kD = FD(730),
      sD = FD(6609),
      UD = FD(1633),
      xD = FD(6709);
    const dD = 1e3,
      uD = 36e5,
      pD = [{
        field: "decodeProbe",
        name: "decode probe"
      }, {
        field: "particleProbe",
        name: "particle probe"
      }];

    function zD(DD, JD, FD) {
      var sD, UD;
      return `${DD}; ${FD?`os ${FD.os}, gpu ${null!==(sD=FD.gpuFamily)&&void 0!==sD?sD:"unknown"} ${null!==(UD=FD.gpuModel)&&void 0!==UD?UD:"unknown"}`:"device unknown"}, version ${kD.e}; ${JD}`
    }

    function jD(DD) {
      var JD;
      const FD = null !== (JD = null === DD || void 0 === DD ? void 0 : DD.backend) && void 0 !== JD ? JD : "none";
      if ("webgl" !== FD) {
        const DD = (0, xD.f)();
        for (const {
            field: JD
          }
          of pD) delete DD[JD];
        return void(0, UD.h)("renderprobe", `decode and particle probes not run: the renderer is ${FD}, and they read WebGL2's draws`)
      }
      const kD = (0, xD.f)();
      for (const {
          field: jD,
          name: tD
        }
        of pD)(0, xD.h)(kD, jD, ["1", "pending"], uD, dD).then((DD => {
        void 0 !== DD && (0, UD.h)("renderprobe", zD(tD, DD, (0, sD.b)(!1)))
      }))
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);