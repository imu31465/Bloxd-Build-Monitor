export const id = 703;
export const ids = [703];
export const modules = {
  57385: (FF, cF, IF) => {
    function KF(FF) {
      return Math.floor(FF / 8)
    }

    function sF(FF) {
      return 1 << FF % 8
    }
    IF.d(cF, {
      OptimizeIndices: () => uF
    });
    class AF {
      constructor(FF) {
        this.size = FF, this._byteArray = new Uint8Array(Math.ceil(this.size / 8))
      }
      get(FF) {
        if (FF >= this.size) throw new RangeError("Bit index out of range");
        const cF = KF(FF),
          IF = sF(FF);
        return 0 !== (this._byteArray[cF] & IF)
      }
      set(FF, cF) {
        if (FF >= this.size) throw new RangeError("Bit index out of range");
        const IF = KF(FF),
          AF = sF(FF);
        cF ? this._byteArray[IF] |= AF : this._byteArray[IF] &= ~AF
      }
    }

    function uF(FF) {
      const cF = [],
        IF = FF.length / 3;
      for (let AF = 0; AF < IF; AF++) cF.push([FF[3 * AF], FF[3 * AF + 1], FF[3 * AF + 2]]);
      const KF = new Map;
      for (let AF = 0; AF < cF.length; AF++) {
        const FF = cF[AF];
        for (const cF of FF) {
          let FF = KF.get(cF);
          FF || KF.set(cF, FF = []), FF.push(AF)
        }
      }
      const sF = new AF(IF),
        uF = [],
        iF = FF => {
          const IF = [FF];
          for (; IF.length > 0;) {
            const FF = IF.pop();
            if (!sF.get(FF)) {
              sF.set(FF, !0), uF.push(cF[FF]);
              for (const AF of cF[FF]) {
                const FF = KF.get(AF);
                if (!FF) return;
                for (const cF of FF) sF.get(cF) || IF.push(cF)
              }
            }
          }
        };
      for (let AF = 0; AF < IF; AF++) sF.get(AF) || iF(AF);
      let bF = 0;
      for (const AF of uF) FF[bF++] = AF[0], FF[bF++] = AF[1], FF[bF++] = AF[2]
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);