export const id = 59;
export const ids = [59];
export const modules = {
  55041: (tt, jt, bt) => {
    bt.d(jt, {
      startRenderProbe: () => Vt
    });
    var dt = bt(651),
      qt = bt(5100),
      Kt = bt(3942),
      Wt = bt(5264);
    const Dt = 1e3,
      Qt = 36e5,
      Ct = [{
        field: "decodeProbe",
        name: "decode probe"
      }, {
        field: "particleProbe",
        name: "particle probe"
      }];

    function Jt(tt, jt, bt) {
      var qt, Kt;
      return `${tt}; ${bt?`os ${bt.os}, gpu ${null!==(qt=bt.gpuFamily)&&void 0!==qt?qt:"unknown"} ${null!==(Kt=bt.gpuModel)&&void 0!==Kt?Kt:"unknown"}`:"device unknown"}, version ${dt.c}; ${jt}`
    }

    function Vt(tt) {
      var jt;
      const bt = null !== (jt = null === tt || void 0 === tt ? void 0 : tt.backend) && void 0 !== jt ? jt : "none";
      if ("webgl" !== bt) {
        const tt = (0, Wt.h)();
        for (const {
            field: jt
          }
          of Ct) delete tt[jt];
        return void(0, Kt.k)("renderprobe", `decode and particle probes not run: the renderer is ${bt}, and they read WebGL2's draws`)
      }
      const dt = (0, Wt.h)();
      for (const {
          field: Vt,
          name: pt
        }
        of Ct)(0, Wt.j)(dt, Vt, ["1", "pending"], Qt, Dt).then((tt => {
        void 0 !== tt && (0, Kt.k)("renderprobe", Jt(pt, tt, (0, qt.b)(!1)))
      }))
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);