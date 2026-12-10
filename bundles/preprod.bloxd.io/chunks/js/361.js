export const id = 361;
export const ids = [361];
export const modules = {
  54178: (rr, Wr, or) => {
    function mr(rr) {
      return Math.floor(rr / 8)
    }

    function xr(rr) {
      return 1 << rr % 8
    }
    or.d(Wr, {
      OptimizeIndices: () => Zr
    });
    class Vr {
      constructor(rr) {
        this.size = rr, this._byteArray = new Uint8Array(Math.ceil(this.size / 8))
      }
      get(rr) {
        if (rr >= this.size) throw new RangeError("Bit index out of range");
        const Wr = mr(rr),
          or = xr(rr);
        return 0 !== (this._byteArray[Wr] & or)
      }
      set(rr, Wr) {
        if (rr >= this.size) throw new RangeError("Bit index out of range");
        const or = mr(rr),
          Vr = xr(rr);
        Wr ? this._byteArray[or] |= Vr : this._byteArray[or] &= ~Vr
      }
    }

    function Zr(rr) {
      const Wr = [],
        or = rr.length / 3;
      for (let Vr = 0; Vr < or; Vr++) Wr.push([rr[3 * Vr], rr[3 * Vr + 1], rr[3 * Vr + 2]]);
      const mr = new Map;
      for (let Vr = 0; Vr < Wr.length; Vr++) {
        const rr = Wr[Vr];
        for (const Wr of rr) {
          let rr = mr.get(Wr);
          rr || mr.set(Wr, rr = []), rr.push(Vr)
        }
      }
      const xr = new Vr(or),
        Zr = [],
        dr = rr => {
          const or = [rr];
          for (; or.length > 0;) {
            const rr = or.pop();
            if (!xr.get(rr)) {
              xr.set(rr, !0), Zr.push(Wr[rr]);
              for (const Vr of Wr[rr]) {
                const rr = mr.get(Vr);
                if (!rr) return;
                for (const Wr of rr) xr.get(Wr) || or.push(Wr)
              }
            }
          }
        };
      for (let Vr = 0; Vr < or; Vr++) xr.get(Vr) || dr(Vr);
      let Rr = 0;
      for (const Vr of Zr) rr[Rr++] = Vr[0], rr[Rr++] = Vr[1], rr[Rr++] = Vr[2]
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);