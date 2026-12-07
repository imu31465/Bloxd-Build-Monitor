export const id = 711;
export const ids = [711];
export const modules = {
  57966: (xx, px, gx) => {
    function Zx(xx) {
      return Math.floor(xx / 8)
    }

    function Px(xx) {
      return 1 << xx % 8
    }
    gx.d(px, {
      OptimizeIndices: () => bx
    });
    class Ux {
      constructor(xx) {
        this.size = xx, this._byteArray = new Uint8Array(Math.ceil(this.size / 8))
      }
      get(xx) {
        if (xx >= this.size) throw new RangeError("Bit index out of range");
        const px = Zx(xx),
          gx = Px(xx);
        return 0 !== (this._byteArray[px] & gx)
      }
      set(xx, px) {
        if (xx >= this.size) throw new RangeError("Bit index out of range");
        const gx = Zx(xx),
          Ux = Px(xx);
        px ? this._byteArray[gx] |= Ux : this._byteArray[gx] &= ~Ux
      }
    }

    function bx(xx) {
      const px = [],
        gx = xx.length / 3;
      for (let Ux = 0; Ux < gx; Ux++) px.push([xx[3 * Ux], xx[3 * Ux + 1], xx[3 * Ux + 2]]);
      const Zx = new Map;
      for (let Ux = 0; Ux < px.length; Ux++) {
        const xx = px[Ux];
        for (const px of xx) {
          let xx = Zx.get(px);
          xx || Zx.set(px, xx = []), xx.push(Ux)
        }
      }
      const Px = new Ux(gx),
        bx = [],
        Fx = xx => {
          const gx = [xx];
          for (; gx.length > 0;) {
            const xx = gx.pop();
            if (!Px.get(xx)) {
              Px.set(xx, !0), bx.push(px[xx]);
              for (const Ux of px[xx]) {
                const xx = Zx.get(Ux);
                if (!xx) return;
                for (const px of xx) Px.get(px) || gx.push(px)
              }
            }
          }
        };
      for (let Ux = 0; Ux < gx; Ux++) Px.get(Ux) || Fx(Ux);
      let fx = 0;
      for (const Ux of bx) xx[fx++] = Ux[0], xx[fx++] = Ux[1], xx[fx++] = Ux[2]
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);