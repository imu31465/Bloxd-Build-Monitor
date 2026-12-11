export const id = 366;
export const ids = [366];
export const modules = {
  54356: (xx, Ex, Hx) => {
    function Kx(xx) {
      return Math.floor(xx / 8)
    }

    function rx(xx) {
      return 1 << xx % 8
    }
    Hx.d(Ex, {
      OptimizeIndices: () => Bx
    });
    class vx {
      constructor(xx) {
        this.size = xx, this._byteArray = new Uint8Array(Math.ceil(this.size / 8))
      }
      get(xx) {
        if (xx >= this.size) throw new RangeError("Bit index out of range");
        const Ex = Kx(xx),
          Hx = rx(xx);
        return 0 !== (this._byteArray[Ex] & Hx)
      }
      set(xx, Ex) {
        if (xx >= this.size) throw new RangeError("Bit index out of range");
        const Hx = Kx(xx),
          vx = rx(xx);
        Ex ? this._byteArray[Hx] |= vx : this._byteArray[Hx] &= ~vx
      }
    }

    function Bx(xx) {
      const Ex = [],
        Hx = xx.length / 3;
      for (let vx = 0; vx < Hx; vx++) Ex.push([xx[3 * vx], xx[3 * vx + 1], xx[3 * vx + 2]]);
      const Kx = new Map;
      for (let vx = 0; vx < Ex.length; vx++) {
        const xx = Ex[vx];
        for (const Ex of xx) {
          let xx = Kx.get(Ex);
          xx || Kx.set(Ex, xx = []), xx.push(vx)
        }
      }
      const rx = new vx(Hx),
        Bx = [],
        ox = xx => {
          const Hx = [xx];
          for (; Hx.length > 0;) {
            const xx = Hx.pop();
            if (!rx.get(xx)) {
              rx.set(xx, !0), Bx.push(Ex[xx]);
              for (const vx of Ex[xx]) {
                const xx = Kx.get(vx);
                if (!xx) return;
                for (const Ex of xx) rx.get(Ex) || Hx.push(Ex)
              }
            }
          }
        };
      for (let vx = 0; vx < Hx; vx++) rx.get(vx) || ox(vx);
      let fx = 0;
      for (const vx of Bx) xx[fx++] = vx[0], xx[fx++] = vx[1], xx[fx++] = vx[2]
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);