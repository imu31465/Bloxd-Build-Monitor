export const id = 375;
export const ids = [375];
export const modules = {
  54317: (TT, wT, NT) => {
    function dT(TT) {
      return Math.floor(TT / 8)
    }

    function yT(TT) {
      return 1 << TT % 8
    }
    NT.d(wT, {
      OptimizeIndices: () => xT
    });
    class rT {
      constructor(TT) {
        this.size = TT, this._byteArray = new Uint8Array(Math.ceil(this.size / 8))
      }
      get(TT) {
        if (TT >= this.size) throw new RangeError("Bit index out of range");
        const wT = dT(TT),
          NT = yT(TT);
        return 0 !== (this._byteArray[wT] & NT)
      }
      set(TT, wT) {
        if (TT >= this.size) throw new RangeError("Bit index out of range");
        const NT = dT(TT),
          rT = yT(TT);
        wT ? this._byteArray[NT] |= rT : this._byteArray[NT] &= ~rT
      }
    }

    function xT(TT) {
      const wT = [],
        NT = TT.length / 3;
      for (let rT = 0; rT < NT; rT++) wT.push([TT[3 * rT], TT[3 * rT + 1], TT[3 * rT + 2]]);
      const dT = new Map;
      for (let rT = 0; rT < wT.length; rT++) {
        const TT = wT[rT];
        for (const wT of TT) {
          let TT = dT.get(wT);
          TT || dT.set(wT, TT = []), TT.push(rT)
        }
      }
      const yT = new rT(NT),
        xT = [],
        YT = TT => {
          const NT = [TT];
          for (; NT.length > 0;) {
            const TT = NT.pop();
            if (!yT.get(TT)) {
              yT.set(TT, !0), xT.push(wT[TT]);
              for (const rT of wT[TT]) {
                const TT = dT.get(rT);
                if (!TT) return;
                for (const wT of TT) yT.get(wT) || NT.push(wT)
              }
            }
          }
        };
      for (let rT = 0; rT < NT; rT++) yT.get(rT) || YT(rT);
      let GT = 0;
      for (const rT of xT) TT[GT++] = rT[0], TT[GT++] = rT[1], TT[GT++] = rT[2]
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);