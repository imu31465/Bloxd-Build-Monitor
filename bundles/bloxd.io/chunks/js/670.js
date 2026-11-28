export const id = 670;
export const ids = [670];
export const modules = {
  55187: (JJ, ZJ, cJ) => {
    function eJ(JJ) {
      return Math.floor(JJ / 8)
    }

    function sJ(JJ) {
      return 1 << JJ % 8
    }
    cJ.d(ZJ, {
      OptimizeIndices: () => WJ
    });
    class nJ {
      constructor(JJ) {
        this.size = JJ, this._byteArray = new Uint8Array(Math.ceil(this.size / 8))
      }
      get(JJ) {
        if (JJ >= this.size) throw new RangeError("Bit index out of range");
        const ZJ = eJ(JJ),
          cJ = sJ(JJ);
        return 0 !== (this._byteArray[ZJ] & cJ)
      }
      set(JJ, ZJ) {
        if (JJ >= this.size) throw new RangeError("Bit index out of range");
        const cJ = eJ(JJ),
          nJ = sJ(JJ);
        ZJ ? this._byteArray[cJ] |= nJ : this._byteArray[cJ] &= ~nJ
      }
    }

    function WJ(JJ) {
      const ZJ = [],
        cJ = JJ.length / 3;
      for (let nJ = 0; nJ < cJ; nJ++) ZJ.push([JJ[3 * nJ], JJ[3 * nJ + 1], JJ[3 * nJ + 2]]);
      const eJ = new Map;
      for (let nJ = 0; nJ < ZJ.length; nJ++) {
        const JJ = ZJ[nJ];
        for (const ZJ of JJ) {
          let JJ = eJ.get(ZJ);
          JJ || eJ.set(ZJ, JJ = []), JJ.push(nJ)
        }
      }
      const sJ = new nJ(cJ),
        WJ = [],
        PJ = JJ => {
          const cJ = [JJ];
          for (; cJ.length > 0;) {
            const JJ = cJ.pop();
            if (!sJ.get(JJ)) {
              sJ.set(JJ, !0), WJ.push(ZJ[JJ]);
              for (const nJ of ZJ[JJ]) {
                const JJ = eJ.get(nJ);
                if (!JJ) return;
                for (const ZJ of JJ) sJ.get(ZJ) || cJ.push(ZJ)
              }
            }
          }
        };
      for (let nJ = 0; nJ < cJ; nJ++) sJ.get(nJ) || PJ(nJ);
      let xJ = 0;
      for (const nJ of WJ) JJ[xJ++] = nJ[0], JJ[xJ++] = nJ[1], JJ[xJ++] = nJ[2]
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);