export const id = 687;
export const ids = [687];
export const modules = {
  56300: (VV, XV, PV) => {
    function tV(VV) {
      return Math.floor(VV / 8)
    }

    function pV(VV) {
      return 1 << VV % 8
    }
    PV.d(XV, {
      OptimizeIndices: () => IV
    });
    class fV {
      constructor(VV) {
        this.size = VV, this._byteArray = new Uint8Array(Math.ceil(this.size / 8))
      }
      get(VV) {
        if (VV >= this.size) throw new RangeError("Bit index out of range");
        const XV = tV(VV),
          PV = pV(VV);
        return 0 !== (this._byteArray[XV] & PV)
      }
      set(VV, XV) {
        if (VV >= this.size) throw new RangeError("Bit index out of range");
        const PV = tV(VV),
          fV = pV(VV);
        XV ? this._byteArray[PV] |= fV : this._byteArray[PV] &= ~fV
      }
    }

    function IV(VV) {
      const XV = [],
        PV = VV.length / 3;
      for (let fV = 0; fV < PV; fV++) XV.push([VV[3 * fV], VV[3 * fV + 1], VV[3 * fV + 2]]);
      const tV = new Map;
      for (let fV = 0; fV < XV.length; fV++) {
        const VV = XV[fV];
        for (const XV of VV) {
          let VV = tV.get(XV);
          VV || tV.set(XV, VV = []), VV.push(fV)
        }
      }
      const pV = new fV(PV),
        IV = [],
        SV = VV => {
          const PV = [VV];
          for (; PV.length > 0;) {
            const VV = PV.pop();
            if (!pV.get(VV)) {
              pV.set(VV, !0), IV.push(XV[VV]);
              for (const fV of XV[VV]) {
                const VV = tV.get(fV);
                if (!VV) return;
                for (const XV of VV) pV.get(XV) || PV.push(XV)
              }
            }
          }
        };
      for (let fV = 0; fV < PV; fV++) pV.get(fV) || SV(fV);
      let gV = 0;
      for (const fV of IV) VV[gV++] = fV[0], VV[gV++] = fV[1], VV[gV++] = fV[2]
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);