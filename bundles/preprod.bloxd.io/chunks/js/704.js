export const id = 704;
export const ids = [704];
export const modules = {
  57430: (II, RI, sI) => {
    function WI(II) {
      return Math.floor(II / 8)
    }

    function QI(II) {
      return 1 << II % 8
    }
    sI.d(RI, {
      OptimizeIndices: () => eI
    });
    class TI {
      constructor(II) {
        this.size = II, this._byteArray = new Uint8Array(Math.ceil(this.size / 8))
      }
      get(II) {
        if (II >= this.size) throw new RangeError("Bit index out of range");
        const RI = WI(II),
          sI = QI(II);
        return 0 !== (this._byteArray[RI] & sI)
      }
      set(II, RI) {
        if (II >= this.size) throw new RangeError("Bit index out of range");
        const sI = WI(II),
          TI = QI(II);
        RI ? this._byteArray[sI] |= TI : this._byteArray[sI] &= ~TI
      }
    }

    function eI(II) {
      const RI = [],
        sI = II.length / 3;
      for (let TI = 0; TI < sI; TI++) RI.push([II[3 * TI], II[3 * TI + 1], II[3 * TI + 2]]);
      const WI = new Map;
      for (let TI = 0; TI < RI.length; TI++) {
        const II = RI[TI];
        for (const RI of II) {
          let II = WI.get(RI);
          II || WI.set(RI, II = []), II.push(TI)
        }
      }
      const QI = new TI(sI),
        eI = [],
        gI = II => {
          const sI = [II];
          for (; sI.length > 0;) {
            const II = sI.pop();
            if (!QI.get(II)) {
              QI.set(II, !0), eI.push(RI[II]);
              for (const TI of RI[II]) {
                const II = WI.get(TI);
                if (!II) return;
                for (const RI of II) QI.get(RI) || sI.push(RI)
              }
            }
          }
        };
      for (let TI = 0; TI < sI; TI++) QI.get(TI) || gI(TI);
      let MI = 0;
      for (const TI of eI) II[MI++] = TI[0], II[MI++] = TI[1], II[MI++] = TI[2]
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);