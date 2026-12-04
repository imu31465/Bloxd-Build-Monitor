export const id = 703;
export const ids = [703];
export const modules = {
  57430: (ss, Ms, qs) => {
    function Ps(ss) {
      return Math.floor(ss / 8)
    }

    function as(ss) {
      return 1 << ss % 8
    }
    qs.d(Ms, {
      OptimizeIndices: () => bs
    });
    class Ys {
      constructor(ss) {
        this.size = ss, this._byteArray = new Uint8Array(Math.ceil(this.size / 8))
      }
      get(ss) {
        if (ss >= this.size) throw new RangeError("Bit index out of range");
        const Ms = Ps(ss),
          qs = as(ss);
        return 0 !== (this._byteArray[Ms] & qs)
      }
      set(ss, Ms) {
        if (ss >= this.size) throw new RangeError("Bit index out of range");
        const qs = Ps(ss),
          Ys = as(ss);
        Ms ? this._byteArray[qs] |= Ys : this._byteArray[qs] &= ~Ys
      }
    }

    function bs(ss) {
      const Ms = [],
        qs = ss.length / 3;
      for (let Ys = 0; Ys < qs; Ys++) Ms.push([ss[3 * Ys], ss[3 * Ys + 1], ss[3 * Ys + 2]]);
      const Ps = new Map;
      for (let Ys = 0; Ys < Ms.length; Ys++) {
        const ss = Ms[Ys];
        for (const Ms of ss) {
          let ss = Ps.get(Ms);
          ss || Ps.set(Ms, ss = []), ss.push(Ys)
        }
      }
      const as = new Ys(qs),
        bs = [],
        gs = ss => {
          const qs = [ss];
          for (; qs.length > 0;) {
            const ss = qs.pop();
            if (!as.get(ss)) {
              as.set(ss, !0), bs.push(Ms[ss]);
              for (const Ys of Ms[ss]) {
                const ss = Ps.get(Ys);
                if (!ss) return;
                for (const Ms of ss) as.get(Ms) || qs.push(Ms)
              }
            }
          }
        };
      for (let Ys = 0; Ys < qs; Ys++) as.get(Ys) || gs(Ys);
      let vs = 0;
      for (const Ys of bs) ss[vs++] = Ys[0], ss[vs++] = Ys[1], ss[vs++] = Ys[2]
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);