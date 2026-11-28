export const id = 59;
export const ids = [59];
export const modules = {
  55283: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      startRenderProbe: () => hJ
    });
    var eJ = cJ(646),
      sJ = cJ(5151),
      nJ = cJ(4010),
      WJ = cJ(5310);
    const PJ = 1e3,
      xJ = 36e5,
      FJ = [{
        field: "decodeProbe",
        name: "decode probe"
      }, {
        field: "particleProbe",
        name: "particle probe"
      }];

    function iJ(JJ, ZJ, cJ) {
      var sJ, nJ;
      return `${JJ}; ${cJ?`os ${cJ.os}, gpu ${null!==(sJ=cJ.gpuFamily)&&void 0!==sJ?sJ:"unknown"} ${null!==(nJ=cJ.gpuModel)&&void 0!==nJ?nJ:"unknown"}`:"device unknown"}, version ${eJ.d}; ${ZJ}`
    }

    function hJ(JJ) {
      var ZJ;
      const cJ = null !== (ZJ = null === JJ || void 0 === JJ ? void 0 : JJ.backend) && void 0 !== ZJ ? ZJ : "none";
      if ("webgl" !== cJ) {
        const JJ = (0, WJ.g)();
        for (const {
            field: ZJ
          }
          of FJ) delete JJ[ZJ];
        return void(0, nJ.l)("renderprobe", `decode and particle probes not run: the renderer is ${cJ}, and they read WebGL2's draws`)
      }
      const eJ = (0, WJ.g)();
      for (const {
          field: hJ,
          name: SJ
        }
        of FJ)(0, WJ.k)(eJ, hJ, ["1", "pending"], xJ, PJ).then((JJ => {
        void 0 !== JJ && (0, nJ.l)("renderprobe", iJ(SJ, JJ, (0, sJ.d)(!1)))
      }))
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);