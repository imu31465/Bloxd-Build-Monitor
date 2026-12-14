export const id = 66;
export const ids = [66];
export const modules = {
  55786: (YY, QY, bY) => {
    bY.d(QY, {
      startRenderProbe: () => ZY
    });
    var lY = bY(745),
      HY = bY(6524),
      vY = bY(1688),
      qY = bY(6626);
    const BY = 1e3,
      VY = 36e5,
      yY = [{
        field: "decodeProbe",
        name: "decode probe"
      }, {
        field: "particleProbe",
        name: "particle probe"
      }];

    function pY(YY, QY, bY) {
      var HY, vY;
      return `${YY}; ${bY?`os ${bY.os}, gpu ${null!==(HY=bY.gpuFamily)&&void 0!==HY?HY:"unknown"} ${null!==(vY=bY.gpuModel)&&void 0!==vY?vY:"unknown"}`:"device unknown"}, version ${lY.e}; ${QY}`
    }

    function ZY(YY) {
      var QY;
      const bY = null !== (QY = null === YY || void 0 === YY ? void 0 : YY.backend) && void 0 !== QY ? QY : "none";
      if ("webgl" !== bY) {
        const YY = (0, qY.f)();
        for (const {
            field: QY
          }
          of yY) delete YY[QY];
        return void(0, vY.j)("renderprobe", `decode and particle probes not run: the renderer is ${bY}, and they read WebGL2's draws`)
      }
      const lY = (0, qY.f)();
      for (const {
          field: ZY,
          name: fY
        }
        of yY)(0, qY.g)(lY, ZY, ["1", "pending"], VY, BY).then((YY => {
        void 0 !== YY && (0, vY.j)("renderprobe", pY(fY, YY, (0, HY.b)(!1)))
      }))
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);