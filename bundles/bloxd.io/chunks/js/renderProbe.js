export const id = 66;
export const ids = [66];
export const modules = {
  55449: (OO, yO, EO) => {
    EO.d(yO, {
      startRenderProbe: () => hO
    });
    var kO = EO(696),
      LO = EO(6347),
      zO = EO(1527),
      nO = EO(6453);
    const dO = 1e3,
      BO = 36e5,
      HO = [{
        field: "decodeProbe",
        name: "decode probe"
      }, {
        field: "particleProbe",
        name: "particle probe"
      }];

    function QO(OO, yO, EO) {
      var LO, zO;
      return `${OO}; ${EO?`os ${EO.os}, gpu ${null!==(LO=EO.gpuFamily)&&void 0!==LO?LO:"unknown"} ${null!==(zO=EO.gpuModel)&&void 0!==zO?zO:"unknown"}`:"device unknown"}, version ${kO.b}; ${yO}`
    }

    function hO(OO) {
      var yO;
      const EO = null !== (yO = null === OO || void 0 === OO ? void 0 : OO.backend) && void 0 !== yO ? yO : "none";
      if ("webgl" !== EO) {
        const OO = (0, nO.f)();
        for (const {
            field: yO
          }
          of HO) delete OO[yO];
        return void(0, zO.j)("renderprobe", `decode and particle probes not run: the renderer is ${EO}, and they read WebGL2's draws`)
      }
      const kO = (0, nO.f)();
      for (const {
          field: hO,
          name: VO
        }
        of HO)(0, nO.i)(kO, hO, ["1", "pending"], BO, dO).then((OO => {
        void 0 !== OO && (0, zO.j)("renderprobe", QO(VO, OO, (0, LO.e)(!1)))
      }))
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);