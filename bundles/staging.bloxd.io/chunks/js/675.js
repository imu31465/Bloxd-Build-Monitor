export const id = 675;
export const ids = [675];
export const modules = {
  55383: (ss, Qs, fs) => {
    function Ts(ss) {
      return Math.floor(ss / 8)
    }

    function ws(ss) {
      return 1 << ss % 8
    }
    fs.d(Qs, {
      OptimizeIndices: () => Ks
    });
    class Ds {
      constructor(ss) {
        this.size = ss, this._byteArray = new Uint8Array(Math.ceil(this.size / 8))
      }
      get(ss) {
        if (ss >= this.size) throw new RangeError("Bit index out of range");
        const Qs = Ts(ss),
          fs = ws(ss);
        return 0 !== (this._byteArray[Qs] & fs)
      }
      set(ss, Qs) {
        if (ss >= this.size) throw new RangeError("Bit index out of range");
        const fs = Ts(ss),
          Ds = ws(ss);
        Qs ? this._byteArray[fs] |= Ds : this._byteArray[fs] &= ~Ds
      }
    }

    function Ks(ss) {
      const Qs = [],
        fs = ss.length / 3;
      for (let Ds = 0; Ds < fs; Ds++) Qs.push([ss[3 * Ds], ss[3 * Ds + 1], ss[3 * Ds + 2]]);
      const Ts = new Map;
      for (let Ds = 0; Ds < Qs.length; Ds++) {
        const ss = Qs[Ds];
        for (const Qs of ss) {
          let ss = Ts.get(Qs);
          ss || Ts.set(Qs, ss = []), ss.push(Ds)
        }
      }
      const ws = new Ds(fs),
        Ks = [],
        ls = ss => {
          const fs = [ss];
          for (; fs.length > 0;) {
            const ss = fs.pop();
            if (!ws.get(ss)) {
              ws.set(ss, !0), Ks.push(Qs[ss]);
              for (const Ds of Qs[ss]) {
                const ss = Ts.get(Ds);
                if (!ss) return;
                for (const Qs of ss) ws.get(Qs) || fs.push(Qs)
              }
            }
          }
        };
      for (let Ds = 0; Ds < fs; Ds++) ws.get(Ds) || ls(Ds);
      let Fs = 0;
      for (const Ds of Ks) ss[Fs++] = Ds[0], ss[Fs++] = Ds[1], ss[Fs++] = Ds[2]
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);