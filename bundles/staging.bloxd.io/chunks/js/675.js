export const id = 675;
export const ids = [675];
export const modules = {
  55399: (CC, DC, lC) => {
    function oC(CC) {
      return Math.floor(CC / 8)
    }

    function aC(CC) {
      return 1 << CC % 8
    }
    lC.d(DC, {
      OptimizeIndices: () => AC
    });
    class PC {
      constructor(CC) {
        this.size = CC, this._byteArray = new Uint8Array(Math.ceil(this.size / 8))
      }
      get(CC) {
        if (CC >= this.size) throw new RangeError("Bit index out of range");
        const DC = oC(CC),
          lC = aC(CC);
        return 0 !== (this._byteArray[DC] & lC)
      }
      set(CC, DC) {
        if (CC >= this.size) throw new RangeError("Bit index out of range");
        const lC = oC(CC),
          PC = aC(CC);
        DC ? this._byteArray[lC] |= PC : this._byteArray[lC] &= ~PC
      }
    }

    function AC(CC) {
      const DC = [],
        lC = CC.length / 3;
      for (let PC = 0; PC < lC; PC++) DC.push([CC[3 * PC], CC[3 * PC + 1], CC[3 * PC + 2]]);
      const oC = new Map;
      for (let PC = 0; PC < DC.length; PC++) {
        const CC = DC[PC];
        for (const DC of CC) {
          let CC = oC.get(DC);
          CC || oC.set(DC, CC = []), CC.push(PC)
        }
      }
      const aC = new PC(lC),
        AC = [],
        KC = CC => {
          const lC = [CC];
          for (; lC.length > 0;) {
            const CC = lC.pop();
            if (!aC.get(CC)) {
              aC.set(CC, !0), AC.push(DC[CC]);
              for (const PC of DC[CC]) {
                const CC = oC.get(PC);
                if (!CC) return;
                for (const DC of CC) aC.get(DC) || lC.push(DC)
              }
            }
          }
        };
      for (let PC = 0; PC < lC; PC++) aC.get(PC) || KC(PC);
      let LC = 0;
      for (const PC of AC) CC[LC++] = PC[0], CC[LC++] = PC[1], CC[LC++] = PC[2]
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);