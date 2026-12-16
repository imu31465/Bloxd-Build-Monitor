export const id = 408;
export const ids = [408];
export const modules = {
  56343: (ww, Pw, Uw) => {
    function Fw(ww) {
      return Math.floor(ww / 8)
    }

    function Dw(ww) {
      return 1 << ww % 8
    }
    Uw.d(Pw, {
      OptimizeIndices: () => jw
    });
    class uw {
      constructor(ww) {
        this.size = ww, this._byteArray = new Uint8Array(Math.ceil(this.size / 8))
      }
      get(ww) {
        if (ww >= this.size) throw new RangeError("Bit index out of range");
        const Pw = Fw(ww),
          Uw = Dw(ww);
        return 0 !== (this._byteArray[Pw] & Uw)
      }
      set(ww, Pw) {
        if (ww >= this.size) throw new RangeError("Bit index out of range");
        const Uw = Fw(ww),
          uw = Dw(ww);
        Pw ? this._byteArray[Uw] |= uw : this._byteArray[Uw] &= ~uw
      }
    }

    function jw(ww) {
      const Pw = [],
        Uw = ww.length / 3;
      for (let uw = 0; uw < Uw; uw++) Pw.push([ww[3 * uw], ww[3 * uw + 1], ww[3 * uw + 2]]);
      const Fw = new Map;
      for (let uw = 0; uw < Pw.length; uw++) {
        const ww = Pw[uw];
        for (const Pw of ww) {
          let ww = Fw.get(Pw);
          ww || Fw.set(Pw, ww = []), ww.push(uw)
        }
      }
      const Dw = new uw(Uw),
        jw = [],
        pw = ww => {
          const Uw = [ww];
          for (; Uw.length > 0;) {
            const ww = Uw.pop();
            if (!Dw.get(ww)) {
              Dw.set(ww, !0), jw.push(Pw[ww]);
              for (const uw of Pw[ww]) {
                const ww = Fw.get(uw);
                if (!ww) return;
                for (const Pw of ww) Dw.get(Pw) || Uw.push(Pw)
              }
            }
          }
        };
      for (let uw = 0; uw < Uw; uw++) Dw.get(uw) || pw(uw);
      let ow = 0;
      for (const uw of jw) ww[ow++] = uw[0], ww[ow++] = uw[1], ww[ow++] = uw[2]
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);