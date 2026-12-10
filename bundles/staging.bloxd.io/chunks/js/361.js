export const id = 361;
export const ids = [361];
export const modules = {
  54173: (ff, tf, If) => {
    function bf(ff) {
      return Math.floor(ff / 8)
    }

    function ef(ff) {
      return 1 << ff % 8
    }
    If.d(tf, {
      OptimizeIndices: () => nf
    });
    class Lf {
      constructor(ff) {
        this.size = ff, this._byteArray = new Uint8Array(Math.ceil(this.size / 8))
      }
      get(ff) {
        if (ff >= this.size) throw new RangeError("Bit index out of range");
        const tf = bf(ff),
          If = ef(ff);
        return 0 !== (this._byteArray[tf] & If)
      }
      set(ff, tf) {
        if (ff >= this.size) throw new RangeError("Bit index out of range");
        const If = bf(ff),
          Lf = ef(ff);
        tf ? this._byteArray[If] |= Lf : this._byteArray[If] &= ~Lf
      }
    }

    function nf(ff) {
      const tf = [],
        If = ff.length / 3;
      for (let Lf = 0; Lf < If; Lf++) tf.push([ff[3 * Lf], ff[3 * Lf + 1], ff[3 * Lf + 2]]);
      const bf = new Map;
      for (let Lf = 0; Lf < tf.length; Lf++) {
        const ff = tf[Lf];
        for (const tf of ff) {
          let ff = bf.get(tf);
          ff || bf.set(tf, ff = []), ff.push(Lf)
        }
      }
      const ef = new Lf(If),
        nf = [],
        Ef = ff => {
          const If = [ff];
          for (; If.length > 0;) {
            const ff = If.pop();
            if (!ef.get(ff)) {
              ef.set(ff, !0), nf.push(tf[ff]);
              for (const Lf of tf[ff]) {
                const ff = bf.get(Lf);
                if (!ff) return;
                for (const tf of ff) ef.get(tf) || If.push(tf)
              }
            }
          }
        };
      for (let Lf = 0; Lf < If; Lf++) ef.get(Lf) || Ef(Lf);
      let af = 0;
      for (const Lf of nf) ff[af++] = Lf[0], ff[af++] = Lf[1], ff[af++] = Lf[2]
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);