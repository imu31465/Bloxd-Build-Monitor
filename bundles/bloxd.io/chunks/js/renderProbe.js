export const id = 66;
export const ids = [66];
export const modules = {
  54242: (ff, tf, If) => {
    If.d(tf, {
      startRenderProbe: () => Df
    });
    var bf = If(736),
      ef = If(6150),
      Lf = If(2847),
      nf = If(6245);
    const Ef = 1e3,
      af = 36e5,
      df = [{
        field: "decodeProbe",
        name: "decode probe"
      }, {
        field: "particleProbe",
        name: "particle probe"
      }];

    function sf(ff, tf, If) {
      var ef, Lf;
      return `${ff}; ${If?`os ${If.os}, gpu ${null!==(ef=If.gpuFamily)&&void 0!==ef?ef:"unknown"} ${null!==(Lf=If.gpuModel)&&void 0!==Lf?Lf:"unknown"}`:"device unknown"}, version ${bf.e}; ${tf}`
    }

    function Df(ff) {
      var tf;
      const If = null !== (tf = null === ff || void 0 === ff ? void 0 : ff.backend) && void 0 !== tf ? tf : "none";
      if ("webgl" !== If) {
        const ff = (0, nf.c)();
        for (const {
            field: tf
          }
          of df) delete ff[tf];
        return void(0, Lf.i)("renderprobe", `decode and particle probes not run: the renderer is ${If}, and they read WebGL2's draws`)
      }
      const bf = (0, nf.c)();
      for (const {
          field: Df,
          name: zf
        }
        of df)(0, nf.g)(bf, Df, ["1", "pending"], af, Ef).then((ff => {
        void 0 !== ff && (0, Lf.i)("renderprobe", sf(zf, ff, (0, ef.c)(!1)))
      }))
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);