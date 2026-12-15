export const id = 389;
export const ids = [389];
export const modules = {
  55389: (OO, yO, EO) => {
    function kO(OO) {
      return Math.floor(OO / 8)
    }

    function LO(OO) {
      return 1 << OO % 8
    }
    EO.d(yO, {
      OptimizeIndices: () => nO
    });
    class zO {
      constructor(OO) {
        this.size = OO, this._byteArray = new Uint8Array(Math.ceil(this.size / 8))
      }
      get(OO) {
        if (OO >= this.size) throw new RangeError("Bit index out of range");
        const yO = kO(OO),
          EO = LO(OO);
        return 0 !== (this._byteArray[yO] & EO)
      }
      set(OO, yO) {
        if (OO >= this.size) throw new RangeError("Bit index out of range");
        const EO = kO(OO),
          zO = LO(OO);
        yO ? this._byteArray[EO] |= zO : this._byteArray[EO] &= ~zO
      }
    }

    function nO(OO) {
      const yO = [],
        EO = OO.length / 3;
      for (let zO = 0; zO < EO; zO++) yO.push([OO[3 * zO], OO[3 * zO + 1], OO[3 * zO + 2]]);
      const kO = new Map;
      for (let zO = 0; zO < yO.length; zO++) {
        const OO = yO[zO];
        for (const yO of OO) {
          let OO = kO.get(yO);
          OO || kO.set(yO, OO = []), OO.push(zO)
        }
      }
      const LO = new zO(EO),
        nO = [],
        dO = OO => {
          const EO = [OO];
          for (; EO.length > 0;) {
            const OO = EO.pop();
            if (!LO.get(OO)) {
              LO.set(OO, !0), nO.push(yO[OO]);
              for (const zO of yO[OO]) {
                const OO = kO.get(zO);
                if (!OO) return;
                for (const yO of OO) LO.get(yO) || EO.push(yO)
              }
            }
          }
        };
      for (let zO = 0; zO < EO; zO++) LO.get(zO) || dO(zO);
      let BO = 0;
      for (const zO of nO) OO[BO++] = zO[0], OO[BO++] = zO[1], OO[BO++] = zO[2]
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);