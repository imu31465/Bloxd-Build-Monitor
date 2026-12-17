export const id = 405;
export const ids = [405];
export const modules = {
  56657: (UU, jU, eU) => {
    function nU(UU) {
      return Math.floor(UU / 8)
    }

    function FU(UU) {
      return 1 << UU % 8
    }
    eU.d(jU, {
      OptimizeIndices: () => pU
    });
    class OU {
      constructor(UU) {
        this.size = UU, this._byteArray = new Uint8Array(Math.ceil(this.size / 8))
      }
      get(UU) {
        if (UU >= this.size) throw new RangeError("Bit index out of range");
        const jU = nU(UU),
          eU = FU(UU);
        return 0 !== (this._byteArray[jU] & eU)
      }
      set(UU, jU) {
        if (UU >= this.size) throw new RangeError("Bit index out of range");
        const eU = nU(UU),
          OU = FU(UU);
        jU ? this._byteArray[eU] |= OU : this._byteArray[eU] &= ~OU
      }
    }

    function pU(UU) {
      const jU = [],
        eU = UU.length / 3;
      for (let OU = 0; OU < eU; OU++) jU.push([UU[3 * OU], UU[3 * OU + 1], UU[3 * OU + 2]]);
      const nU = new Map;
      for (let OU = 0; OU < jU.length; OU++) {
        const UU = jU[OU];
        for (const jU of UU) {
          let UU = nU.get(jU);
          UU || nU.set(jU, UU = []), UU.push(OU)
        }
      }
      const FU = new OU(eU),
        pU = [],
        KU = UU => {
          const eU = [UU];
          for (; eU.length > 0;) {
            const UU = eU.pop();
            if (!FU.get(UU)) {
              FU.set(UU, !0), pU.push(jU[UU]);
              for (const OU of jU[UU]) {
                const UU = nU.get(OU);
                if (!UU) return;
                for (const jU of UU) FU.get(jU) || eU.push(jU)
              }
            }
          }
        };
      for (let OU = 0; OU < eU; OU++) FU.get(OU) || KU(OU);
      let TU = 0;
      for (const OU of pU) UU[TU++] = OU[0], UU[TU++] = OU[1], UU[TU++] = OU[2]
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);