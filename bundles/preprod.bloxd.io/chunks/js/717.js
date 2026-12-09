export const id = 717;
export const ids = [717];
export const modules = {
  58707: (tt, pt, ht) => {
    function Lt(tt) {
      return Math.floor(tt / 8)
    }

    function Rt(tt) {
      return 1 << tt % 8
    }
    ht.d(pt, {
      OptimizeIndices: () => bt
    });
    class At {
      constructor(tt) {
        this.size = tt, this._byteArray = new Uint8Array(Math.ceil(this.size / 8))
      }
      get(tt) {
        if (tt >= this.size) throw new RangeError("Bit index out of range");
        const pt = Lt(tt),
          ht = Rt(tt);
        return 0 !== (this._byteArray[pt] & ht)
      }
      set(tt, pt) {
        if (tt >= this.size) throw new RangeError("Bit index out of range");
        const ht = Lt(tt),
          At = Rt(tt);
        pt ? this._byteArray[ht] |= At : this._byteArray[ht] &= ~At
      }
    }

    function bt(tt) {
      const pt = [],
        ht = tt.length / 3;
      for (let At = 0; At < ht; At++) pt.push([tt[3 * At], tt[3 * At + 1], tt[3 * At + 2]]);
      const Lt = new Map;
      for (let At = 0; At < pt.length; At++) {
        const tt = pt[At];
        for (const pt of tt) {
          let tt = Lt.get(pt);
          tt || Lt.set(pt, tt = []), tt.push(At)
        }
      }
      const Rt = new At(ht),
        bt = [],
        Ut = tt => {
          const ht = [tt];
          for (; ht.length > 0;) {
            const tt = ht.pop();
            if (!Rt.get(tt)) {
              Rt.set(tt, !0), bt.push(pt[tt]);
              for (const At of pt[tt]) {
                const tt = Lt.get(At);
                if (!tt) return;
                for (const pt of tt) Rt.get(pt) || ht.push(pt)
              }
            }
          }
        };
      for (let At = 0; At < ht; At++) Rt.get(At) || Ut(At);
      let Gt = 0;
      for (const At of bt) tt[Gt++] = At[0], tt[Gt++] = At[1], tt[Gt++] = At[2]
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);