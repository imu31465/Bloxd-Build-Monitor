export const id = 71;
export const ids = [71];
export const modules = {
  56524: (OO, DO, MO) => {
    MO.d(DO, {
      startRenderProbe: () => LO
    });
    var TO = MO(679),
      SO = MO(6829),
      HO = MO(1687),
      IO = MO(6939);
    const uO = 1e3,
      kO = 36e5,
      aO = [{
        field: "decodeProbe",
        name: "decode probe"
      }, {
        field: "particleProbe",
        name: "particle probe"
      }];

    function QO(OO, DO, MO) {
      var SO, HO;
      return `${OO}; ${MO?`os ${MO.os}, gpu ${null!==(SO=MO.gpuFamily)&&void 0!==SO?SO:"unknown"} ${null!==(HO=MO.gpuModel)&&void 0!==HO?HO:"unknown"}`:"device unknown"}, version ${TO.b}; ${DO}`
    }

    function LO(OO) {
      var DO;
      const MO = null !== (DO = null === OO || void 0 === OO ? void 0 : OO.backend) && void 0 !== DO ? DO : "none";
      if ("webgl" !== MO) {
        const OO = (0, IO.i)();
        for (const {
            field: DO
          }
          of aO) delete OO[DO];
        return void(0, HO.f)("renderprobe", `decode and particle probes not run: the renderer is ${MO}, and they read WebGL2's draws`)
      }
      const TO = (0, IO.i)();
      for (const {
          field: LO,
          name: gO
        }
        of aO)(0, IO.j)(TO, LO, ["1", "pending"], kO, uO).then((OO => {
        void 0 !== OO && (0, HO.f)("renderprobe", QO(gO, OO, (0, SO.b)(!1)))
      }))
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);