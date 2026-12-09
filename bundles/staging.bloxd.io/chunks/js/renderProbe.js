export const id = 65;
export const ids = [65];
export const modules = {
  58761: (tt, pt, ht) => {
    ht.d(pt, {
      startRenderProbe: () => mt
    });
    var Lt = ht(732),
      Rt = ht(6219),
      At = ht(2792),
      bt = ht(6417);
    const Ut = 1e3,
      Gt = 36e5,
      et = [{
        field: "decodeProbe",
        name: "decode probe"
      }, {
        field: "particleProbe",
        name: "particle probe"
      }];

    function kt(tt, pt, ht) {
      var Rt, At;
      return `${tt}; ${ht?`os ${ht.os}, gpu ${null!==(Rt=ht.gpuFamily)&&void 0!==Rt?Rt:"unknown"} ${null!==(At=ht.gpuModel)&&void 0!==At?At:"unknown"}`:"device unknown"}, version ${Lt.b}; ${pt}`
    }

    function mt(tt) {
      var pt;
      const ht = null !== (pt = null === tt || void 0 === tt ? void 0 : tt.backend) && void 0 !== pt ? pt : "none";
      if ("webgl" !== ht) {
        const tt = (0, bt.f)();
        for (const {
            field: pt
          }
          of et) delete tt[pt];
        return void(0, At.j)("renderprobe", `decode and particle probes not run: the renderer is ${ht}, and they read WebGL2's draws`)
      }
      const Lt = (0, bt.f)();
      for (const {
          field: mt,
          name: Tt
        }
        of et)(0, bt.i)(Lt, mt, ["1", "pending"], Gt, Ut).then((tt => {
        void 0 !== tt && (0, At.j)("renderprobe", kt(Tt, tt, (0, Rt.b)(!1)))
      }))
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);