export const id = 395;
export const ids = [395];
export const modules = {
  56119: (kk, ek, Ck) => {
    function Xk(kk) {
      return Math.floor(kk / 8)
    }

    function Sk(kk) {
      return 1 << kk % 8
    }
    Ck.d(ek, {
      OptimizeIndices: () => wk
    });
    class Tk {
      constructor(kk) {
        this.size = kk, this._byteArray = new Uint8Array(Math.ceil(this.size / 8))
      }
      get(kk) {
        if (kk >= this.size) throw new RangeError("Bit index out of range");
        const ek = Xk(kk),
          Ck = Sk(kk);
        return 0 !== (this._byteArray[ek] & Ck)
      }
      set(kk, ek) {
        if (kk >= this.size) throw new RangeError("Bit index out of range");
        const Ck = Xk(kk),
          Tk = Sk(kk);
        ek ? this._byteArray[Ck] |= Tk : this._byteArray[Ck] &= ~Tk
      }
    }

    function wk(kk) {
      const ek = [],
        Ck = kk.length / 3;
      for (let Tk = 0; Tk < Ck; Tk++) ek.push([kk[3 * Tk], kk[3 * Tk + 1], kk[3 * Tk + 2]]);
      const Xk = new Map;
      for (let Tk = 0; Tk < ek.length; Tk++) {
        const kk = ek[Tk];
        for (const ek of kk) {
          let kk = Xk.get(ek);
          kk || Xk.set(ek, kk = []), kk.push(Tk)
        }
      }
      const Sk = new Tk(Ck),
        wk = [],
        ik = kk => {
          const Ck = [kk];
          for (; Ck.length > 0;) {
            const kk = Ck.pop();
            if (!Sk.get(kk)) {
              Sk.set(kk, !0), wk.push(ek[kk]);
              for (const Tk of ek[kk]) {
                const kk = Xk.get(Tk);
                if (!kk) return;
                for (const ek of kk) Sk.get(ek) || Ck.push(ek)
              }
            }
          }
        };
      for (let Tk = 0; Tk < Ck; Tk++) Sk.get(Tk) || ik(Tk);
      let Gk = 0;
      for (const Tk of wk) kk[Gk++] = Tk[0], kk[Gk++] = Tk[1], kk[Gk++] = Tk[2]
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);