export const id = 717;
export const ids = [717];
export const modules = {
  58775: (NN, nN, eN) => {
    function tN(NN) {
      return Math.floor(NN / 8)
    }

    function ON(NN) {
      return 1 << NN % 8
    }
    eN.d(nN, {
      OptimizeIndices: () => uN
    });
    class VN {
      constructor(NN) {
        this.size = NN, this._byteArray = new Uint8Array(Math.ceil(this.size / 8))
      }
      get(NN) {
        if (NN >= this.size) throw new RangeError("Bit index out of range");
        const nN = tN(NN),
          eN = ON(NN);
        return 0 !== (this._byteArray[nN] & eN)
      }
      set(NN, nN) {
        if (NN >= this.size) throw new RangeError("Bit index out of range");
        const eN = tN(NN),
          VN = ON(NN);
        nN ? this._byteArray[eN] |= VN : this._byteArray[eN] &= ~VN
      }
    }

    function uN(NN) {
      const nN = [],
        eN = NN.length / 3;
      for (let VN = 0; VN < eN; VN++) nN.push([NN[3 * VN], NN[3 * VN + 1], NN[3 * VN + 2]]);
      const tN = new Map;
      for (let VN = 0; VN < nN.length; VN++) {
        const NN = nN[VN];
        for (const nN of NN) {
          let NN = tN.get(nN);
          NN || tN.set(nN, NN = []), NN.push(VN)
        }
      }
      const ON = new VN(eN),
        uN = [],
        KN = NN => {
          const eN = [NN];
          for (; eN.length > 0;) {
            const NN = eN.pop();
            if (!ON.get(NN)) {
              ON.set(NN, !0), uN.push(nN[NN]);
              for (const VN of nN[NN]) {
                const NN = tN.get(VN);
                if (!NN) return;
                for (const nN of NN) ON.get(nN) || eN.push(nN)
              }
            }
          }
        };
      for (let VN = 0; VN < eN; VN++) ON.get(VN) || KN(VN);
      let HN = 0;
      for (const VN of uN) NN[HN++] = VN[0], NN[HN++] = VN[1], NN[HN++] = VN[2]
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);