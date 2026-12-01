export const id = 315;
export const ids = [315];
export const modules = {
  43655: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      blankPhotoCode: () => tx,
      reportBlankPhoto: () => Sx
    });
    var rx = Ox(2119),
      Kx = Ox(1510),
      hx = Ox(99),
      cx = Ox(329),
      Jx = Ox(5477);

    function tx(xx, Hx, Ox, rx, Kx) {
      return `${xx}-${Hx}-${null===Ox?"noloss":Ox>=rx?"loss_photo":`loss_${(0,Jx.j)(rx-Ox)}`}-${Kx}`
    }

    function Sx(xx, Hx, Ox, Jx) {
      var Sx, Dx;
      const ox = (0, hx.getOperatingSystem)(),
        ix = "ios" === ox ? `ios_${(0,cx.b)()}` : ox,
        Xx = tx(null !== (Sx = null === (Dx = (0, Kx.S)().gameRender()) || void 0 === Dx ? void 0 : Dx.renderer) && void 0 !== Sx ? Sx : "unknown", ix, Jx, Ox, Hx);
      (0, rx.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${xx} times on ${(0,hx.getBrowserName)()}, then ${Hx}`), Xx)
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);