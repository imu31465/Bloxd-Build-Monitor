export const id = 66;
export const ids = [66];
export const modules = {
  55583: (pp, op, gp) => {
    gp.d(op, {
      startRenderProbe: () => lp
    });
    var Zp = gp(784),
      Tp = gp(6534),
      zp = gp(1735),
      Op = gp(6619);
    const Dp = 1e3,
      ap = 36e5,
      Bp = [{
        field: "decodeProbe",
        name: "decode probe"
      }, {
        field: "particleProbe",
        name: "particle probe"
      }];

    function Ip(pp, op, gp) {
      var Tp, zp;
      return `${pp}; ${gp?`os ${gp.os}, gpu ${null!==(Tp=gp.gpuFamily)&&void 0!==Tp?Tp:"unknown"} ${null!==(zp=gp.gpuModel)&&void 0!==zp?zp:"unknown"}`:"device unknown"}, version ${Zp.e}; ${op}`
    }

    function lp(pp) {
      var op;
      const gp = null !== (op = null === pp || void 0 === pp ? void 0 : pp.backend) && void 0 !== op ? op : "none";
      if ("webgl" !== gp) {
        const pp = (0, Op.i)();
        for (const {
            field: op
          }
          of Bp) delete pp[op];
        return void(0, zp.l)("renderprobe", `decode and particle probes not run: the renderer is ${gp}, and they read WebGL2's draws`)
      }
      const Zp = (0, Op.i)();
      for (const {
          field: lp,
          name: bp
        }
        of Bp)(0, Op.k)(Zp, lp, ["1", "pending"], ap, Dp).then((pp => {
        void 0 !== pp && (0, zp.l)("renderprobe", Ip(bp, pp, (0, Tp.b)(!1)))
      }))
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);