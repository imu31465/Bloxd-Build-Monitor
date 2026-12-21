export const id = 408;
export const ids = [408];
export const modules = {
  56255: (kk, Rk, jk) => {
    function rk(kk) {
      return Math.floor(kk / 8)
    }

    function Yk(kk) {
      return 1 << kk % 8
    }
    jk.d(Rk, {
      OptimizeIndices: () => wk
    });
    class Qk {
      constructor(kk) {
        this.size = kk, this._byteArray = new Uint8Array(Math.ceil(this.size / 8))
      }
      get(kk) {
        if (kk >= this.size) throw new RangeError("Bit index out of range");
        const Rk = rk(kk),
          jk = Yk(kk);
        return 0 !== (this._byteArray[Rk] & jk)
      }
      set(kk, Rk) {
        if (kk >= this.size) throw new RangeError("Bit index out of range");
        const jk = rk(kk),
          Qk = Yk(kk);
        Rk ? this._byteArray[jk] |= Qk : this._byteArray[jk] &= ~Qk
      }
    }

    function wk(kk) {
      const Rk = [],
        jk = kk.length / 3;
      for (let Qk = 0; Qk < jk; Qk++) Rk.push([kk[3 * Qk], kk[3 * Qk + 1], kk[3 * Qk + 2]]);
      const rk = new Map;
      for (let Qk = 0; Qk < Rk.length; Qk++) {
        const kk = Rk[Qk];
        for (const Rk of kk) {
          let kk = rk.get(Rk);
          kk || rk.set(Rk, kk = []), kk.push(Qk)
        }
      }
      const Yk = new Qk(jk),
        wk = [],
        Tk = kk => {
          const jk = [kk];
          for (; jk.length > 0;) {
            const kk = jk.pop();
            if (!Yk.get(kk)) {
              Yk.set(kk, !0), wk.push(Rk[kk]);
              for (const Qk of Rk[kk]) {
                const kk = rk.get(Qk);
                if (!kk) return;
                for (const Rk of kk) Yk.get(Rk) || jk.push(Rk)
              }
            }
          }
        };
      for (let Qk = 0; Qk < jk; Qk++) Yk.get(Qk) || Tk(Qk);
      let ck = 0;
      for (const Qk of wk) kk[ck++] = Qk[0], kk[ck++] = Qk[1], kk[ck++] = Qk[2]
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);