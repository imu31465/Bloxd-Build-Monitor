export const id = 670;
export const ids = [670];
export const modules = {
  54935: (tt, jt, bt) => {
    function dt(tt) {
      return Math.floor(tt / 8)
    }

    function qt(tt) {
      return 1 << tt % 8
    }
    bt.d(jt, {
      OptimizeIndices: () => Wt
    });
    class Kt {
      constructor(tt) {
        this.size = tt, this._byteArray = new Uint8Array(Math.ceil(this.size / 8))
      }
      get(tt) {
        if (tt >= this.size) throw new RangeError("Bit index out of range");
        const jt = dt(tt),
          bt = qt(tt);
        return 0 !== (this._byteArray[jt] & bt)
      }
      set(tt, jt) {
        if (tt >= this.size) throw new RangeError("Bit index out of range");
        const bt = dt(tt),
          Kt = qt(tt);
        jt ? this._byteArray[bt] |= Kt : this._byteArray[bt] &= ~Kt
      }
    }

    function Wt(tt) {
      const jt = [],
        bt = tt.length / 3;
      for (let Kt = 0; Kt < bt; Kt++) jt.push([tt[3 * Kt], tt[3 * Kt + 1], tt[3 * Kt + 2]]);
      const dt = new Map;
      for (let Kt = 0; Kt < jt.length; Kt++) {
        const tt = jt[Kt];
        for (const jt of tt) {
          let tt = dt.get(jt);
          tt || dt.set(jt, tt = []), tt.push(Kt)
        }
      }
      const qt = new Kt(bt),
        Wt = [],
        Dt = tt => {
          const bt = [tt];
          for (; bt.length > 0;) {
            const tt = bt.pop();
            if (!qt.get(tt)) {
              qt.set(tt, !0), Wt.push(jt[tt]);
              for (const Kt of jt[tt]) {
                const tt = dt.get(Kt);
                if (!tt) return;
                for (const jt of tt) qt.get(jt) || bt.push(jt)
              }
            }
          }
        };
      for (let Kt = 0; Kt < bt; Kt++) qt.get(Kt) || Dt(Kt);
      let Qt = 0;
      for (const Kt of Wt) tt[Qt++] = Kt[0], tt[Qt++] = Kt[1], tt[Qt++] = Kt[2]
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);