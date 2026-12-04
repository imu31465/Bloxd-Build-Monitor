export const id = 704;
export const ids = [704];
export const modules = {
  57443: (ss, ds, xs) => {
    function fs(ss) {
      return Math.floor(ss / 8)
    }

    function Bs(ss) {
      return 1 << ss % 8
    }
    xs.d(ds, {
      OptimizeIndices: () => Ys
    });
    class Gs {
      constructor(ss) {
        this.size = ss, this._byteArray = new Uint8Array(Math.ceil(this.size / 8))
      }
      get(ss) {
        if (ss >= this.size) throw new RangeError("Bit index out of range");
        const ds = fs(ss),
          xs = Bs(ss);
        return 0 !== (this._byteArray[ds] & xs)
      }
      set(ss, ds) {
        if (ss >= this.size) throw new RangeError("Bit index out of range");
        const xs = fs(ss),
          Gs = Bs(ss);
        ds ? this._byteArray[xs] |= Gs : this._byteArray[xs] &= ~Gs
      }
    }

    function Ys(ss) {
      const ds = [],
        xs = ss.length / 3;
      for (let Gs = 0; Gs < xs; Gs++) ds.push([ss[3 * Gs], ss[3 * Gs + 1], ss[3 * Gs + 2]]);
      const fs = new Map;
      for (let Gs = 0; Gs < ds.length; Gs++) {
        const ss = ds[Gs];
        for (const ds of ss) {
          let ss = fs.get(ds);
          ss || fs.set(ds, ss = []), ss.push(Gs)
        }
      }
      const Bs = new Gs(xs),
        Ys = [],
        Xs = ss => {
          const xs = [ss];
          for (; xs.length > 0;) {
            const ss = xs.pop();
            if (!Bs.get(ss)) {
              Bs.set(ss, !0), Ys.push(ds[ss]);
              for (const Gs of ds[ss]) {
                const ss = fs.get(Gs);
                if (!ss) return;
                for (const ds of ss) Bs.get(ds) || xs.push(ds)
              }
            }
          }
        };
      for (let Gs = 0; Gs < xs; Gs++) Bs.get(Gs) || Xs(Gs);
      let rs = 0;
      for (const Gs of Ys) ss[rs++] = Gs[0], ss[rs++] = Gs[1], ss[rs++] = Gs[2]
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);