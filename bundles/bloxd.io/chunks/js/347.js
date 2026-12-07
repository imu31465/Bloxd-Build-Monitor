export const id = 347;
export const ids = [347];
export const modules = {
  45135: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      blankPhotoCode: () => fx,
      reportBlankPhoto: () => zx
    });
    var Zx = gx(2215),
      Px = gx(1547),
      Ux = gx(110),
      bx = gx(986),
      Fx = gx(5950);

    function fx(xx, px, gx, Zx, Px) {
      return `${xx}-${px}-${null===gx?"noloss":gx>=Zx?"loss_photo":`loss_${(0,Fx.k)(Zx-gx)}`}-${Px}`
    }

    function zx(xx, px, gx, Fx) {
      var zx, kx;
      const sx = (0, Ux.getOperatingSystem)(),
        ax = "ios" === sx ? `ios_${(0,bx.b)()}` : sx,
        wx = fx(null !== (zx = null === (kx = (0, Px.Q)().gameRender()) || void 0 === kx ? void 0 : kx.renderer) && void 0 !== zx ? zx : "unknown", ax, Fx, gx, px);
      (0, Zx.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${xx} times on ${(0,Ux.getBrowserName)()}, then ${px}`), wx)
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);