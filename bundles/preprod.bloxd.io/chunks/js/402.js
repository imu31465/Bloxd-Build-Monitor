export const id = 402;
export const ids = [402];
export const modules = {
  56420: (DD, JD, FD) => {
    function kD(DD) {
      return Math.floor(DD / 8)
    }

    function sD(DD) {
      return 1 << DD % 8
    }
    FD.d(JD, {
      OptimizeIndices: () => xD
    });
    class UD {
      constructor(DD) {
        this.size = DD, this._byteArray = new Uint8Array(Math.ceil(this.size / 8))
      }
      get(DD) {
        if (DD >= this.size) throw new RangeError("Bit index out of range");
        const JD = kD(DD),
          FD = sD(DD);
        return 0 !== (this._byteArray[JD] & FD)
      }
      set(DD, JD) {
        if (DD >= this.size) throw new RangeError("Bit index out of range");
        const FD = kD(DD),
          UD = sD(DD);
        JD ? this._byteArray[FD] |= UD : this._byteArray[FD] &= ~UD
      }
    }

    function xD(DD) {
      const JD = [],
        FD = DD.length / 3;
      for (let UD = 0; UD < FD; UD++) JD.push([DD[3 * UD], DD[3 * UD + 1], DD[3 * UD + 2]]);
      const kD = new Map;
      for (let UD = 0; UD < JD.length; UD++) {
        const DD = JD[UD];
        for (const JD of DD) {
          let DD = kD.get(JD);
          DD || kD.set(JD, DD = []), DD.push(UD)
        }
      }
      const sD = new UD(FD),
        xD = [],
        dD = DD => {
          const FD = [DD];
          for (; FD.length > 0;) {
            const DD = FD.pop();
            if (!sD.get(DD)) {
              sD.set(DD, !0), xD.push(JD[DD]);
              for (const UD of JD[DD]) {
                const DD = kD.get(UD);
                if (!DD) return;
                for (const JD of DD) sD.get(JD) || FD.push(JD)
              }
            }
          }
        };
      for (let UD = 0; UD < FD; UD++) sD.get(UD) || dD(UD);
      let uD = 0;
      for (const UD of xD) DD[uD++] = UD[0], DD[uD++] = UD[1], DD[uD++] = UD[2]
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);