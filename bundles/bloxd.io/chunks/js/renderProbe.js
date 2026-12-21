export const id = 71;
export const ids = [71];
export const modules = {
  56319: (kk, Rk, jk) => {
    jk.d(Rk, {
      startRenderProbe: () => Ak
    });
    var rk = jk(778),
      Yk = jk(6858),
      Qk = jk(1720),
      wk = jk(6952);
    const Tk = 1e3,
      ck = 36e5,
      yk = [{
        field: "decodeProbe",
        name: "decode probe"
      }, {
        field: "particleProbe",
        name: "particle probe"
      }];

    function Uk(kk, Rk, jk) {
      var Yk, Qk;
      return `${kk}; ${jk?`os ${jk.os}, gpu ${null!==(Yk=jk.gpuFamily)&&void 0!==Yk?Yk:"unknown"} ${null!==(Qk=jk.gpuModel)&&void 0!==Qk?Qk:"unknown"}`:"device unknown"}, version ${rk.d}; ${Rk}`
    }

    function Ak(kk) {
      var Rk;
      const jk = null !== (Rk = null === kk || void 0 === kk ? void 0 : kk.backend) && void 0 !== Rk ? Rk : "none";
      if ("webgl" !== jk) {
        const kk = (0, wk.f)();
        for (const {
            field: Rk
          }
          of yk) delete kk[Rk];
        return void(0, Qk.k)("renderprobe", `decode and particle probes not run: the renderer is ${jk}, and they read WebGL2's draws`)
      }
      const rk = (0, wk.f)();
      for (const {
          field: Ak,
          name: Ck
        }
        of yk)(0, wk.g)(rk, Ak, ["1", "pending"], ck, Tk).then((kk => {
        void 0 !== kk && (0, Qk.k)("renderprobe", Uk(Ck, kk, (0, Yk.c)(!1)))
      }))
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);