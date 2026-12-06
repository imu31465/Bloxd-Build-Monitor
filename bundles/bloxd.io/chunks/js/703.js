export const id = 703;
export const ids = [703];
export const modules = {
  57418: (ss, Cs, ts) => {
    function ks(ss) {
      return Math.floor(ss / 8)
    }

    function os(ss) {
      return 1 << ss % 8
    }
    ts.d(Cs, {
      OptimizeIndices: () => Ps
    });
    class Es {
      constructor(ss) {
        this.size = ss, this._byteArray = new Uint8Array(Math.ceil(this.size / 8))
      }
      get(ss) {
        if (ss >= this.size) throw new RangeError("Bit index out of range");
        const Cs = ks(ss),
          ts = os(ss);
        return 0 !== (this._byteArray[Cs] & ts)
      }
      set(ss, Cs) {
        if (ss >= this.size) throw new RangeError("Bit index out of range");
        const ts = ks(ss),
          Es = os(ss);
        Cs ? this._byteArray[ts] |= Es : this._byteArray[ts] &= ~Es
      }
    }

    function Ps(ss) {
      const Cs = [],
        ts = ss.length / 3;
      for (let Es = 0; Es < ts; Es++) Cs.push([ss[3 * Es], ss[3 * Es + 1], ss[3 * Es + 2]]);
      const ks = new Map;
      for (let Es = 0; Es < Cs.length; Es++) {
        const ss = Cs[Es];
        for (const Cs of ss) {
          let ss = ks.get(Cs);
          ss || ks.set(Cs, ss = []), ss.push(Es)
        }
      }
      const os = new Es(ts),
        Ps = [],
        Os = ss => {
          const ts = [ss];
          for (; ts.length > 0;) {
            const ss = ts.pop();
            if (!os.get(ss)) {
              os.set(ss, !0), Ps.push(Cs[ss]);
              for (const Es of Cs[ss]) {
                const ss = ks.get(Es);
                if (!ss) return;
                for (const Cs of ss) os.get(Cs) || ts.push(Cs)
              }
            }
          }
        };
      for (let Es = 0; Es < ts; Es++) os.get(Es) || Os(Es);
      let zs = 0;
      for (const Es of Ps) ss[zs++] = Es[0], ss[zs++] = Es[1], ss[zs++] = Es[2]
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);