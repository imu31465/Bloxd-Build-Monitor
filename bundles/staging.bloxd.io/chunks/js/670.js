export const id = 670;
export const ids = [670];
export const modules = {
  54947: (XX, RX, CX) => {
    function fX(XX) {
      return Math.floor(XX / 8)
    }

    function aX(XX) {
      return 1 << XX % 8
    }
    CX.d(RX, {
      OptimizeIndices: () => AX
    });
    class nX {
      constructor(XX) {
        this.size = XX, this._byteArray = new Uint8Array(Math.ceil(this.size / 8))
      }
      get(XX) {
        if (XX >= this.size) throw new RangeError("Bit index out of range");
        const RX = fX(XX),
          CX = aX(XX);
        return 0 !== (this._byteArray[RX] & CX)
      }
      set(XX, RX) {
        if (XX >= this.size) throw new RangeError("Bit index out of range");
        const CX = fX(XX),
          nX = aX(XX);
        RX ? this._byteArray[CX] |= nX : this._byteArray[CX] &= ~nX
      }
    }

    function AX(XX) {
      const RX = [],
        CX = XX.length / 3;
      for (let nX = 0; nX < CX; nX++) RX.push([XX[3 * nX], XX[3 * nX + 1], XX[3 * nX + 2]]);
      const fX = new Map;
      for (let nX = 0; nX < RX.length; nX++) {
        const XX = RX[nX];
        for (const RX of XX) {
          let XX = fX.get(RX);
          XX || fX.set(RX, XX = []), XX.push(nX)
        }
      }
      const aX = new nX(CX),
        AX = [],
        oX = XX => {
          const CX = [XX];
          for (; CX.length > 0;) {
            const XX = CX.pop();
            if (!aX.get(XX)) {
              aX.set(XX, !0), AX.push(RX[XX]);
              for (const nX of RX[XX]) {
                const XX = fX.get(nX);
                if (!XX) return;
                for (const RX of XX) aX.get(RX) || CX.push(RX)
              }
            }
          }
        };
      for (let nX = 0; nX < CX; nX++) aX.get(nX) || oX(nX);
      let iX = 0;
      for (const nX of AX) XX[iX++] = nX[0], XX[iX++] = nX[1], XX[iX++] = nX[2]
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);