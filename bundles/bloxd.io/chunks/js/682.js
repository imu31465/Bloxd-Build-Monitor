export const id = 682;
export const ids = [682];
export const modules = {
  65584: (xx, Hx, Ox) => {
    function rx(xx, Hx, Ox, rx, Kx, hx, cx) {
      const Jx = Hx,
        tx = rx,
        Sx = Ox;
      xx[Sx + 0] = Jx[tx + 0], xx[Sx + 1] = Jx[tx + 1], xx[Sx + 2] = Jx[tx + 2], xx[Sx + 3] = Jx[tx + 3], xx[Sx + 4] = Jx[tx + 4], xx[Sx + 5] = Jx[tx + 5], xx[Sx + 6] = Jx[tx + 6], xx[Sx + 7] = Jx[tx + 7], xx[Sx + 8] = Jx[tx + 8], xx[Sx + 9] = Jx[tx + 9], xx[Sx + 10] = Jx[tx + 10], xx[Sx + 11] = Jx[tx + 11], xx[Sx + 12] = Jx[tx + 12] - Kx, xx[Sx + 13] = Jx[tx + 13] - hx, xx[Sx + 14] = Jx[tx + 14] - cx, xx[Sx + 15] = Jx[tx + 15]
    }

    function Kx(xx) {
      return (Hx, Ox, Kx, hx) => {
        const cx = xx.camera;
        if (!cx) return void rx(Hx, Ox, Kx, hx, 0, 0, 0);
        const Jx = cx.worldMatrix;
        rx(Hx, Ox, Kx, hx, Jx[12], Jx[13], Jx[14])
      }
    }
    Ox.r(Hx), Ox.d(Hx, {
      makePackMeshWorld: () => Kx,
      packMat4IntoF32WithOffset: () => rx
    })
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);