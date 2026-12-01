export const id = 685;
export const ids = [685];
export const modules = {
  55812: (rr, Lr, tr) => {
    function pr(rr) {
      return Math.floor(rr / 8)
    }

    function sr(rr) {
      return 1 << rr % 8
    }
    tr.d(Lr, {
      OptimizeIndices: () => Cr
    });
    class Kr {
      constructor(rr) {
        this.size = rr, this._byteArray = new Uint8Array(Math.ceil(this.size / 8))
      }
      get(rr) {
        if (rr >= this.size) throw new RangeError("Bit index out of range");
        const Lr = pr(rr),
          tr = sr(rr);
        return 0 !== (this._byteArray[Lr] & tr)
      }
      set(rr, Lr) {
        if (rr >= this.size) throw new RangeError("Bit index out of range");
        const tr = pr(rr),
          Kr = sr(rr);
        Lr ? this._byteArray[tr] |= Kr : this._byteArray[tr] &= ~Kr
      }
    }

    function Cr(rr) {
      const Lr = [],
        tr = rr.length / 3;
      for (let Kr = 0; Kr < tr; Kr++) Lr.push([rr[3 * Kr], rr[3 * Kr + 1], rr[3 * Kr + 2]]);
      const pr = new Map;
      for (let Kr = 0; Kr < Lr.length; Kr++) {
        const rr = Lr[Kr];
        for (const Lr of rr) {
          let rr = pr.get(Lr);
          rr || pr.set(Lr, rr = []), rr.push(Kr)
        }
      }
      const sr = new Kr(tr),
        Cr = [],
        br = rr => {
          const tr = [rr];
          for (; tr.length > 0;) {
            const rr = tr.pop();
            if (!sr.get(rr)) {
              sr.set(rr, !0), Cr.push(Lr[rr]);
              for (const Kr of Lr[rr]) {
                const rr = pr.get(Kr);
                if (!rr) return;
                for (const Lr of rr) sr.get(Lr) || tr.push(Lr)
              }
            }
          }
        };
      for (let Kr = 0; Kr < tr; Kr++) sr.get(Kr) || br(Kr);
      let kr = 0;
      for (const Kr of Cr) rr[kr++] = Kr[0], rr[kr++] = Kr[1], rr[kr++] = Kr[2]
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);