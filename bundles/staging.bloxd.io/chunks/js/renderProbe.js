export const id = 71;
export const ids = [71];
export const modules = {
  57168: (II, JI, iI) => {
    iI.d(JI, {
      startRenderProbe: () => xI
    });
    var pI = iI(789),
      rI = iI(6886),
      mI = iI(1746),
      EI = iI(7020);
    const gI = 1e3,
      wI = 36e5,
      MI = [{
        field: "decodeProbe",
        name: "decode probe"
      }, {
        field: "particleProbe",
        name: "particle probe"
      }];

    function uI(II, JI, iI) {
      var rI, mI;
      return `${II}; ${iI?`os ${iI.os}, gpu ${null!==(rI=iI.gpuFamily)&&void 0!==rI?rI:"unknown"} ${null!==(mI=iI.gpuModel)&&void 0!==mI?mI:"unknown"}`:"device unknown"}, version ${pI.c}; ${JI}`
    }

    function xI(II) {
      var JI;
      const iI = null !== (JI = null === II || void 0 === II ? void 0 : II.backend) && void 0 !== JI ? JI : "none";
      if ("webgl" !== iI) {
        const II = (0, EI.g)();
        for (const {
            field: JI
          }
          of MI) delete II[JI];
        return void(0, mI.k)("renderprobe", `decode and particle probes not run: the renderer is ${iI}, and they read WebGL2's draws`)
      }
      const pI = (0, EI.g)();
      for (const {
          field: xI,
          name: kI
        }
        of MI)(0, EI.j)(pI, xI, ["1", "pending"], wI, gI).then((II => {
        void 0 !== II && (0, mI.k)("renderprobe", uI(kI, II, (0, rI.b)(!1)))
      }))
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);