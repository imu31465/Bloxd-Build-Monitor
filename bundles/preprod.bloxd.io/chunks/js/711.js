export const id = 711;
export const ids = [711];
export const modules = {
  58136: (bb, Lb, Qb) => {
    function Yb(bb) {
      return Math.floor(bb / 8)
    }

    function Vb(bb) {
      return 1 << bb % 8
    }
    Qb.d(Lb, {
      OptimizeIndices: () => Sb
    });
    class Hb {
      constructor(bb) {
        this.size = bb, this._byteArray = new Uint8Array(Math.ceil(this.size / 8))
      }
      get(bb) {
        if (bb >= this.size) throw new RangeError("Bit index out of range");
        const Lb = Yb(bb),
          Qb = Vb(bb);
        return 0 !== (this._byteArray[Lb] & Qb)
      }
      set(bb, Lb) {
        if (bb >= this.size) throw new RangeError("Bit index out of range");
        const Qb = Yb(bb),
          Hb = Vb(bb);
        Lb ? this._byteArray[Qb] |= Hb : this._byteArray[Qb] &= ~Hb
      }
    }

    function Sb(bb) {
      const Lb = [],
        Qb = bb.length / 3;
      for (let Hb = 0; Hb < Qb; Hb++) Lb.push([bb[3 * Hb], bb[3 * Hb + 1], bb[3 * Hb + 2]]);
      const Yb = new Map;
      for (let Hb = 0; Hb < Lb.length; Hb++) {
        const bb = Lb[Hb];
        for (const Lb of bb) {
          let bb = Yb.get(Lb);
          bb || Yb.set(Lb, bb = []), bb.push(Hb)
        }
      }
      const Vb = new Hb(Qb),
        Sb = [],
        rb = bb => {
          const Qb = [bb];
          for (; Qb.length > 0;) {
            const bb = Qb.pop();
            if (!Vb.get(bb)) {
              Vb.set(bb, !0), Sb.push(Lb[bb]);
              for (const Hb of Lb[bb]) {
                const bb = Yb.get(Hb);
                if (!bb) return;
                for (const Lb of bb) Vb.get(Lb) || Qb.push(Lb)
              }
            }
          }
        };
      for (let Hb = 0; Hb < Qb; Hb++) Vb.get(Hb) || rb(Hb);
      let fb = 0;
      for (const Hb of Sb) bb[fb++] = Hb[0], bb[fb++] = Hb[1], bb[fb++] = Hb[2]
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);