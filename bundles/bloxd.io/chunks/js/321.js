export const id = 321;
export const ids = [321];
export const modules = {
  42616: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      blankPhotoCode: () => fx,
      reportBlankPhoto: () => cx
    });
    var Kx = Hx(2225),
      rx = Hx(1520),
      vx = Hx(113),
      Bx = Hx(937),
      ox = Hx(6321);

    function fx(xx, Ex, Hx, Kx, rx) {
      return `${xx}-${Ex}-${null===Hx?"noloss":Hx>=Kx?"loss_photo":`loss_${(0,ox.d)(Kx-Hx)}`}-${rx}`
    }

    function cx(xx, Ex, Hx, ox) {
      var cx, Tx;
      const px = (0, vx.getOperatingSystem)(),
        hx = "ios" === px ? `ios_${(0,Bx.d)()}` : px,
        Px = fx(null !== (cx = null === (Tx = (0, rx.W)().gameRender()) || void 0 === Tx ? void 0 : Tx.renderer) && void 0 !== cx ? cx : "unknown", hx, ox, Hx, Ex);
      (0, Kx.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${xx} times on ${(0,vx.getBrowserName)()}, then ${Ex}`), Px)
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);