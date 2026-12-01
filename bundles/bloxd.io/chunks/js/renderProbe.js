export const id = 62;
export const ids = [62];
export const modules = {
  56311: (ee, Me, Pe) => {
    Pe.d(Me, {
      startRenderProbe: () => Ke
    });
    var Be = Pe(669),
      fe = Pe(5332),
      Ee = Pe(4115),
      Ne = Pe(5504);
    const Qe = 1e3,
      Fe = 36e5,
      ge = [{
        field: "decodeProbe",
        name: "decode probe"
      }, {
        field: "particleProbe",
        name: "particle probe"
      }];

    function Ue(ee, Me, Pe) {
      var fe, Ee;
      return `${ee}; ${Pe?`os ${Pe.os}, gpu ${null!==(fe=Pe.gpuFamily)&&void 0!==fe?fe:"unknown"} ${null!==(Ee=Pe.gpuModel)&&void 0!==Ee?Ee:"unknown"}`:"device unknown"}, version ${Be.d}; ${Me}`
    }

    function Ke(ee) {
      var Me;
      const Pe = null !== (Me = null === ee || void 0 === ee ? void 0 : ee.backend) && void 0 !== Me ? Me : "none";
      if ("webgl" !== Pe) {
        const ee = (0, Ne.d)();
        for (const {
            field: Me
          }
          of ge) delete ee[Me];
        return void(0, Ee.j)("renderprobe", `decode and particle probes not run: the renderer is ${Pe}, and they read WebGL2's draws`)
      }
      const Be = (0, Ne.d)();
      for (const {
          field: Ke,
          name: ke
        }
        of ge)(0, Ne.f)(Be, Ke, ["1", "pending"], Fe, Qe).then((ee => {
        void 0 !== ee && (0, Ee.j)("renderprobe", Ue(ke, ee, (0, fe.e)(!1)))
      }))
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);