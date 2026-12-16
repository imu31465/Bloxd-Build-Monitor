export const id = 408;
export const ids = [408];
export const modules = {
  57107: (II, JI, iI) => {
    function pI(II) {
      return Math.floor(II / 8)
    }

    function rI(II) {
      return 1 << II % 8
    }
    iI.d(JI, {
      OptimizeIndices: () => EI
    });
    class mI {
      constructor(II) {
        this.size = II, this._byteArray = new Uint8Array(Math.ceil(this.size / 8))
      }
      get(II) {
        if (II >= this.size) throw new RangeError("Bit index out of range");
        const JI = pI(II),
          iI = rI(II);
        return 0 !== (this._byteArray[JI] & iI)
      }
      set(II, JI) {
        if (II >= this.size) throw new RangeError("Bit index out of range");
        const iI = pI(II),
          mI = rI(II);
        JI ? this._byteArray[iI] |= mI : this._byteArray[iI] &= ~mI
      }
    }

    function EI(II) {
      const JI = [],
        iI = II.length / 3;
      for (let mI = 0; mI < iI; mI++) JI.push([II[3 * mI], II[3 * mI + 1], II[3 * mI + 2]]);
      const pI = new Map;
      for (let mI = 0; mI < JI.length; mI++) {
        const II = JI[mI];
        for (const JI of II) {
          let II = pI.get(JI);
          II || pI.set(JI, II = []), II.push(mI)
        }
      }
      const rI = new mI(iI),
        EI = [],
        gI = II => {
          const iI = [II];
          for (; iI.length > 0;) {
            const II = iI.pop();
            if (!rI.get(II)) {
              rI.set(II, !0), EI.push(JI[II]);
              for (const mI of JI[II]) {
                const II = pI.get(mI);
                if (!II) return;
                for (const JI of II) rI.get(JI) || iI.push(JI)
              }
            }
          }
        };
      for (let mI = 0; mI < iI; mI++) rI.get(mI) || gI(mI);
      let wI = 0;
      for (const mI of EI) II[wI++] = mI[0], II[wI++] = mI[1], II[wI++] = mI[2]
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);