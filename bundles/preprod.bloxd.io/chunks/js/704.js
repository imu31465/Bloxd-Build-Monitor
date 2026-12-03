export const id = 704;
export const ids = [704];
export const modules = {
  57627: (UU, uU, FU) => {
    function tU(UU) {
      return Math.floor(UU / 8)
    }

    function aU(UU) {
      return 1 << UU % 8
    }
    FU.d(uU, {
      OptimizeIndices: () => pU
    });
    class gU {
      constructor(UU) {
        this.size = UU, this._byteArray = new Uint8Array(Math.ceil(this.size / 8))
      }
      get(UU) {
        if (UU >= this.size) throw new RangeError("Bit index out of range");
        const uU = tU(UU),
          FU = aU(UU);
        return 0 !== (this._byteArray[uU] & FU)
      }
      set(UU, uU) {
        if (UU >= this.size) throw new RangeError("Bit index out of range");
        const FU = tU(UU),
          gU = aU(UU);
        uU ? this._byteArray[FU] |= gU : this._byteArray[FU] &= ~gU
      }
    }

    function pU(UU) {
      const uU = [],
        FU = UU.length / 3;
      for (let gU = 0; gU < FU; gU++) uU.push([UU[3 * gU], UU[3 * gU + 1], UU[3 * gU + 2]]);
      const tU = new Map;
      for (let gU = 0; gU < uU.length; gU++) {
        const UU = uU[gU];
        for (const uU of UU) {
          let UU = tU.get(uU);
          UU || tU.set(uU, UU = []), UU.push(gU)
        }
      }
      const aU = new gU(FU),
        pU = [],
        nU = UU => {
          const FU = [UU];
          for (; FU.length > 0;) {
            const UU = FU.pop();
            if (!aU.get(UU)) {
              aU.set(UU, !0), pU.push(uU[UU]);
              for (const gU of uU[UU]) {
                const UU = tU.get(gU);
                if (!UU) return;
                for (const uU of UU) aU.get(uU) || FU.push(uU)
              }
            }
          }
        };
      for (let gU = 0; gU < FU; gU++) aU.get(gU) || nU(gU);
      let NU = 0;
      for (const gU of pU) UU[NU++] = gU[0], UU[NU++] = gU[1], UU[NU++] = gU[2]
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);