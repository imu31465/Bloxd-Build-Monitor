export const id = 713;
export const ids = [713];
export const modules = {
  58581: (PP, JP, RP) => {
    function AP(PP) {
      return Math.floor(PP / 8)
    }

    function fP(PP) {
      return 1 << PP % 8
    }
    RP.d(JP, {
      OptimizeIndices: () => SP
    });
    class sP {
      constructor(PP) {
        this.size = PP, this._byteArray = new Uint8Array(Math.ceil(this.size / 8))
      }
      get(PP) {
        if (PP >= this.size) throw new RangeError("Bit index out of range");
        const JP = AP(PP),
          RP = fP(PP);
        return 0 !== (this._byteArray[JP] & RP)
      }
      set(PP, JP) {
        if (PP >= this.size) throw new RangeError("Bit index out of range");
        const RP = AP(PP),
          sP = fP(PP);
        JP ? this._byteArray[RP] |= sP : this._byteArray[RP] &= ~sP
      }
    }

    function SP(PP) {
      const JP = [],
        RP = PP.length / 3;
      for (let sP = 0; sP < RP; sP++) JP.push([PP[3 * sP], PP[3 * sP + 1], PP[3 * sP + 2]]);
      const AP = new Map;
      for (let sP = 0; sP < JP.length; sP++) {
        const PP = JP[sP];
        for (const JP of PP) {
          let PP = AP.get(JP);
          PP || AP.set(JP, PP = []), PP.push(sP)
        }
      }
      const fP = new sP(RP),
        SP = [],
        GP = PP => {
          const RP = [PP];
          for (; RP.length > 0;) {
            const PP = RP.pop();
            if (!fP.get(PP)) {
              fP.set(PP, !0), SP.push(JP[PP]);
              for (const sP of JP[PP]) {
                const PP = AP.get(sP);
                if (!PP) return;
                for (const JP of PP) fP.get(JP) || RP.push(JP)
              }
            }
          }
        };
      for (let sP = 0; sP < RP; sP++) fP.get(sP) || GP(sP);
      let lP = 0;
      for (const sP of SP) PP[lP++] = sP[0], PP[lP++] = sP[1], PP[lP++] = sP[2]
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);