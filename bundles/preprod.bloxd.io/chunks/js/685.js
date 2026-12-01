export const id = 685;
export const ids = [685];
export const modules = {
  55990: (FF, jF, pF) => {
    function HF(FF) {
      return Math.floor(FF / 8)
    }

    function oF(FF) {
      return 1 << FF % 8
    }
    pF.d(jF, {
      OptimizeIndices: () => WF
    });
    class vF {
      constructor(FF) {
        this.size = FF, this._byteArray = new Uint8Array(Math.ceil(this.size / 8))
      }
      get(FF) {
        if (FF >= this.size) throw new RangeError("Bit index out of range");
        const jF = HF(FF),
          pF = oF(FF);
        return 0 !== (this._byteArray[jF] & pF)
      }
      set(FF, jF) {
        if (FF >= this.size) throw new RangeError("Bit index out of range");
        const pF = HF(FF),
          vF = oF(FF);
        jF ? this._byteArray[pF] |= vF : this._byteArray[pF] &= ~vF
      }
    }

    function WF(FF) {
      const jF = [],
        pF = FF.length / 3;
      for (let vF = 0; vF < pF; vF++) jF.push([FF[3 * vF], FF[3 * vF + 1], FF[3 * vF + 2]]);
      const HF = new Map;
      for (let vF = 0; vF < jF.length; vF++) {
        const FF = jF[vF];
        for (const jF of FF) {
          let FF = HF.get(jF);
          FF || HF.set(jF, FF = []), FF.push(vF)
        }
      }
      const oF = new vF(pF),
        WF = [],
        tF = FF => {
          const pF = [FF];
          for (; pF.length > 0;) {
            const FF = pF.pop();
            if (!oF.get(FF)) {
              oF.set(FF, !0), WF.push(jF[FF]);
              for (const vF of jF[FF]) {
                const FF = HF.get(vF);
                if (!FF) return;
                for (const jF of FF) oF.get(jF) || pF.push(jF)
              }
            }
          }
        };
      for (let vF = 0; vF < pF; vF++) oF.get(vF) || tF(vF);
      let KF = 0;
      for (const vF of WF) FF[KF++] = vF[0], FF[KF++] = vF[1], FF[KF++] = vF[2]
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);