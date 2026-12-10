export const id = 717;
export const ids = [717];
export const modules = {
  58415: (ss, ws, Gs) => {
    function us(ss) {
      return Math.floor(ss / 8)
    }

    function ns(ss) {
      return 1 << ss % 8
    }
    Gs.d(ws, {
      OptimizeIndices: () => Es
    });
    class cs {
      constructor(ss) {
        this.size = ss, this._byteArray = new Uint8Array(Math.ceil(this.size / 8))
      }
      get(ss) {
        if (ss >= this.size) throw new RangeError("Bit index out of range");
        const ws = us(ss),
          Gs = ns(ss);
        return 0 !== (this._byteArray[ws] & Gs)
      }
      set(ss, ws) {
        if (ss >= this.size) throw new RangeError("Bit index out of range");
        const Gs = us(ss),
          cs = ns(ss);
        ws ? this._byteArray[Gs] |= cs : this._byteArray[Gs] &= ~cs
      }
    }

    function Es(ss) {
      const ws = [],
        Gs = ss.length / 3;
      for (let cs = 0; cs < Gs; cs++) ws.push([ss[3 * cs], ss[3 * cs + 1], ss[3 * cs + 2]]);
      const us = new Map;
      for (let cs = 0; cs < ws.length; cs++) {
        const ss = ws[cs];
        for (const ws of ss) {
          let ss = us.get(ws);
          ss || us.set(ws, ss = []), ss.push(cs)
        }
      }
      const ns = new cs(Gs),
        Es = [],
        Ks = ss => {
          const Gs = [ss];
          for (; Gs.length > 0;) {
            const ss = Gs.pop();
            if (!ns.get(ss)) {
              ns.set(ss, !0), Es.push(ws[ss]);
              for (const cs of ws[ss]) {
                const ss = us.get(cs);
                if (!ss) return;
                for (const ws of ss) ns.get(ws) || Gs.push(ws)
              }
            }
          }
        };
      for (let cs = 0; cs < Gs; cs++) ns.get(cs) || Ks(cs);
      let bs = 0;
      for (const cs of Es) ss[bs++] = cs[0], ss[bs++] = cs[1], ss[bs++] = cs[2]
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);