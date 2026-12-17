export const id = 405;
export const ids = [405];
export const modules = {
  56453: (OO, DO, MO) => {
    function TO(OO) {
      return Math.floor(OO / 8)
    }

    function SO(OO) {
      return 1 << OO % 8
    }
    MO.d(DO, {
      OptimizeIndices: () => IO
    });
    class HO {
      constructor(OO) {
        this.size = OO, this._byteArray = new Uint8Array(Math.ceil(this.size / 8))
      }
      get(OO) {
        if (OO >= this.size) throw new RangeError("Bit index out of range");
        const DO = TO(OO),
          MO = SO(OO);
        return 0 !== (this._byteArray[DO] & MO)
      }
      set(OO, DO) {
        if (OO >= this.size) throw new RangeError("Bit index out of range");
        const MO = TO(OO),
          HO = SO(OO);
        DO ? this._byteArray[MO] |= HO : this._byteArray[MO] &= ~HO
      }
    }

    function IO(OO) {
      const DO = [],
        MO = OO.length / 3;
      for (let HO = 0; HO < MO; HO++) DO.push([OO[3 * HO], OO[3 * HO + 1], OO[3 * HO + 2]]);
      const TO = new Map;
      for (let HO = 0; HO < DO.length; HO++) {
        const OO = DO[HO];
        for (const DO of OO) {
          let OO = TO.get(DO);
          OO || TO.set(DO, OO = []), OO.push(HO)
        }
      }
      const SO = new HO(MO),
        IO = [],
        uO = OO => {
          const MO = [OO];
          for (; MO.length > 0;) {
            const OO = MO.pop();
            if (!SO.get(OO)) {
              SO.set(OO, !0), IO.push(DO[OO]);
              for (const HO of DO[OO]) {
                const OO = TO.get(HO);
                if (!OO) return;
                for (const DO of OO) SO.get(DO) || MO.push(DO)
              }
            }
          }
        };
      for (let HO = 0; HO < MO; HO++) SO.get(HO) || uO(HO);
      let kO = 0;
      for (const HO of IO) OO[kO++] = HO[0], OO[kO++] = HO[1], OO[kO++] = HO[2]
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);