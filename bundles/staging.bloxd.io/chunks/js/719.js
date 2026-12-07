export const id = 719;
export const ids = [719];
export const modules = {
  67714: (xx, px, gx) => {
    function Zx(xx, px, gx, Zx, Px, Ux, bx) {
      const Fx = px,
        fx = Zx,
        zx = gx;
      xx[zx + 0] = Fx[fx + 0], xx[zx + 1] = Fx[fx + 1], xx[zx + 2] = Fx[fx + 2], xx[zx + 3] = Fx[fx + 3], xx[zx + 4] = Fx[fx + 4], xx[zx + 5] = Fx[fx + 5], xx[zx + 6] = Fx[fx + 6], xx[zx + 7] = Fx[fx + 7], xx[zx + 8] = Fx[fx + 8], xx[zx + 9] = Fx[fx + 9], xx[zx + 10] = Fx[fx + 10], xx[zx + 11] = Fx[fx + 11], xx[zx + 12] = Fx[fx + 12] - Px, xx[zx + 13] = Fx[fx + 13] - Ux, xx[zx + 14] = Fx[fx + 14] - bx, xx[zx + 15] = Fx[fx + 15]
    }

    function Px(xx) {
      return (px, gx, Px, Ux) => {
        const bx = xx.camera;
        if (!bx) return void Zx(px, gx, Px, Ux, 0, 0, 0);
        const Fx = bx.worldMatrix;
        Zx(px, gx, Px, Ux, Fx[12], Fx[13], Fx[14])
      }
    }
    gx.r(px), gx.d(px, {
      makePackMeshWorld: () => Px,
      packMat4IntoF32WithOffset: () => Zx
    })
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);