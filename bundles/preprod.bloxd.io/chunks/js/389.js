export const id = 389;
export const ids = [389];
export const modules = {
  55523: (pp, op, gp) => {
    function Zp(pp) {
      return Math.floor(pp / 8)
    }

    function Tp(pp) {
      return 1 << pp % 8
    }
    gp.d(op, {
      OptimizeIndices: () => Op
    });
    class zp {
      constructor(pp) {
        this.size = pp, this._byteArray = new Uint8Array(Math.ceil(this.size / 8))
      }
      get(pp) {
        if (pp >= this.size) throw new RangeError("Bit index out of range");
        const op = Zp(pp),
          gp = Tp(pp);
        return 0 !== (this._byteArray[op] & gp)
      }
      set(pp, op) {
        if (pp >= this.size) throw new RangeError("Bit index out of range");
        const gp = Zp(pp),
          zp = Tp(pp);
        op ? this._byteArray[gp] |= zp : this._byteArray[gp] &= ~zp
      }
    }

    function Op(pp) {
      const op = [],
        gp = pp.length / 3;
      for (let zp = 0; zp < gp; zp++) op.push([pp[3 * zp], pp[3 * zp + 1], pp[3 * zp + 2]]);
      const Zp = new Map;
      for (let zp = 0; zp < op.length; zp++) {
        const pp = op[zp];
        for (const op of pp) {
          let pp = Zp.get(op);
          pp || Zp.set(op, pp = []), pp.push(zp)
        }
      }
      const Tp = new zp(gp),
        Op = [],
        Dp = pp => {
          const gp = [pp];
          for (; gp.length > 0;) {
            const pp = gp.pop();
            if (!Tp.get(pp)) {
              Tp.set(pp, !0), Op.push(op[pp]);
              for (const zp of op[pp]) {
                const pp = Zp.get(zp);
                if (!pp) return;
                for (const op of pp) Tp.get(op) || gp.push(op)
              }
            }
          }
        };
      for (let zp = 0; zp < gp; zp++) Tp.get(zp) || Dp(zp);
      let ap = 0;
      for (const zp of Op) pp[ap++] = zp[0], pp[ap++] = zp[1], pp[ap++] = zp[2]
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);