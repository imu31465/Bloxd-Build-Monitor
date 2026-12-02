export const id = 62;
export const ids = [62];
export const modules = {
  56360: (VV, XV, PV) => {
    PV.d(XV, {
      startRenderProbe: () => cV
    });
    var tV = PV(676),
      pV = PV(5638),
      fV = PV(4265),
      IV = PV(5821);
    const SV = 1e3,
      gV = 36e5,
      jV = [{
        field: "decodeProbe",
        name: "decode probe"
      }, {
        field: "particleProbe",
        name: "particle probe"
      }];

    function ZV(VV, XV, PV) {
      var pV, fV;
      return `${VV}; ${PV?`os ${PV.os}, gpu ${null!==(pV=PV.gpuFamily)&&void 0!==pV?pV:"unknown"} ${null!==(fV=PV.gpuModel)&&void 0!==fV?fV:"unknown"}`:"device unknown"}, version ${tV.c}; ${XV}`
    }

    function cV(VV) {
      var XV;
      const PV = null !== (XV = null === VV || void 0 === VV ? void 0 : VV.backend) && void 0 !== XV ? XV : "none";
      if ("webgl" !== PV) {
        const VV = (0, IV.g)();
        for (const {
            field: XV
          }
          of jV) delete VV[XV];
        return void(0, fV.i)("renderprobe", `decode and particle probes not run: the renderer is ${PV}, and they read WebGL2's draws`)
      }
      const tV = (0, IV.g)();
      for (const {
          field: cV,
          name: bV
        }
        of jV)(0, IV.h)(tV, cV, ["1", "pending"], gV, SV).then((VV => {
        void 0 !== VV && (0, fV.i)("renderprobe", ZV(bV, VV, (0, pV.e)(!1)))
      }))
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);