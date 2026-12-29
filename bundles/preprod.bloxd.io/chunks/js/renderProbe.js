export const id = 69;
export const ids = [69];
export const modules = {
  56180: (kk, ek, Ck) => {
    Ck.d(ek, {
      startRenderProbe: () => dk
    });
    var Xk = Ck(438),
      Sk = Ck(7540),
      Tk = Ck(2417),
      wk = Ck(7671);
    const ik = 1e3,
      Gk = 36e5,
      Vk = [{
        field: "decodeProbe",
        name: "decode probe"
      }, {
        field: "particleProbe",
        name: "particle probe"
      }];

    function Yk(kk, ek, Ck) {
      var Sk, Tk;
      return `${kk}; ${Ck?`os ${Ck.os}, gpu ${null!==(Sk=Ck.gpuFamily)&&void 0!==Sk?Sk:"unknown"} ${null!==(Tk=Ck.gpuModel)&&void 0!==Tk?Tk:"unknown"}`:"device unknown"}, version ${Xk.b}; ${ek}`
    }

    function dk(kk) {
      var ek;
      const Ck = null !== (ek = null === kk || void 0 === kk ? void 0 : kk.backend) && void 0 !== ek ? ek : "none";
      if ("webgl" !== Ck) {
        const kk = (0, wk.g)();
        for (const {
            field: ek
          }
          of Vk) delete kk[ek];
        return void(0, Tk.i)("renderprobe", `decode and particle probes not run: the renderer is ${Ck}, and they read WebGL2's draws`)
      }
      const Xk = (0, wk.g)();
      for (const {
          field: dk,
          name: uk
        }
        of Vk)(0, wk.j)(Xk, dk, ["1", "pending"], Gk, ik).then((kk => {
        void 0 !== kk && (0, Tk.i)("renderprobe", Yk(uk, kk, (0, Sk.e)(!1)))
      }))
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);