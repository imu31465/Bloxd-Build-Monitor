export const id = 675;
export const ids = [675];
export const modules = {
  55951: (xx, Hx, Ox) => {
    function rx(xx) {
      return Math.floor(xx / 8)
    }

    function Kx(xx) {
      return 1 << xx % 8
    }
    Ox.d(Hx, {
      OptimizeIndices: () => cx
    });
    class hx {
      constructor(xx) {
        this.size = xx, this._byteArray = new Uint8Array(Math.ceil(this.size / 8))
      }
      get(xx) {
        if (xx >= this.size) throw new RangeError("Bit index out of range");
        const Hx = rx(xx),
          Ox = Kx(xx);
        return 0 !== (this._byteArray[Hx] & Ox)
      }
      set(xx, Hx) {
        if (xx >= this.size) throw new RangeError("Bit index out of range");
        const Ox = rx(xx),
          hx = Kx(xx);
        Hx ? this._byteArray[Ox] |= hx : this._byteArray[Ox] &= ~hx
      }
    }

    function cx(xx) {
      const Hx = [],
        Ox = xx.length / 3;
      for (let hx = 0; hx < Ox; hx++) Hx.push([xx[3 * hx], xx[3 * hx + 1], xx[3 * hx + 2]]);
      const rx = new Map;
      for (let hx = 0; hx < Hx.length; hx++) {
        const xx = Hx[hx];
        for (const Hx of xx) {
          let xx = rx.get(Hx);
          xx || rx.set(Hx, xx = []), xx.push(hx)
        }
      }
      const Kx = new hx(Ox),
        cx = [],
        Jx = xx => {
          const Ox = [xx];
          for (; Ox.length > 0;) {
            const xx = Ox.pop();
            if (!Kx.get(xx)) {
              Kx.set(xx, !0), cx.push(Hx[xx]);
              for (const hx of Hx[xx]) {
                const xx = rx.get(hx);
                if (!xx) return;
                for (const Hx of xx) Kx.get(Hx) || Ox.push(Hx)
              }
            }
          }
        };
      for (let hx = 0; hx < Ox; hx++) Kx.get(hx) || Jx(hx);
      let tx = 0;
      for (const hx of cx) xx[tx++] = hx[0], xx[tx++] = hx[1], xx[tx++] = hx[2]
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);