export const id = 347;
export const ids = [347];
export const modules = {
  45166: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      blankPhotoCode: () => fb,
      reportBlankPhoto: () => mb
    });
    var Yb = Qb(2219),
      Vb = Qb(1589),
      Hb = Qb(111),
      Sb = Qb(981),
      rb = Qb(5944);

    function fb(bb, Lb, Qb, Yb, Vb) {
      return `${bb}-${Lb}-${null===Qb?"noloss":Qb>=Yb?"loss_photo":`loss_${(0,rb.k)(Yb-Qb)}`}-${Vb}`
    }

    function mb(bb, Lb, Qb, rb) {
      var mb, Ab;
      const Fb = (0, Hb.getOperatingSystem)(),
        wb = "ios" === Fb ? `ios_${(0,Sb.b)()}` : Fb,
        Xb = fb(null !== (mb = null === (Ab = (0, Vb.ib)().gameRender()) || void 0 === Ab ? void 0 : Ab.renderer) && void 0 !== mb ? mb : "unknown", wb, rb, Qb, Lb);
      (0, Yb.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${bb} times on ${(0,Hb.getBrowserName)()}, then ${Lb}`), Xb)
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);