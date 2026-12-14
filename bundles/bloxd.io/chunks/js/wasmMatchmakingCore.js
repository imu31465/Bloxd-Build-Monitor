export const id = 87;
export const ids = [87];
export const modules = {
  41246: (pp, op, gp) => {
    gp.d(op, {
      e: () => Dp,
      f: () => Op,
      h: () => ap,
      k: () => Bp
    });
    let Zp = 0;
    const Tp = new Set;

    function zp() {
      for (const pp of [...Tp]) pp()
    }

    function Op(pp) {
      let op = !0;
      Zp++, 1 === Zp && zp();
      const gp = () => {
        op && (op = !1, null === pp || void 0 === pp || pp.removeEventListener("abort", gp), Zp--, 0 === Zp && zp())
      };
      return null !== pp && void 0 !== pp && pp.aborted ? gp() : null === pp || void 0 === pp || pp.addEventListener("abort", gp, {
        once: !0
      }), gp
    }

    function Dp(pp, op) {
      const gp = Op(op);
      return pp.then(gp, gp), pp
    }

    function ap() {
      return Zp > 0
    }

    function Bp(pp) {
      return Tp.add(pp), () => {
        Tp.delete(pp)
      }
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);