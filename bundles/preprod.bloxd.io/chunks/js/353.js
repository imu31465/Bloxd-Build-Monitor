export const id = 353;
export const ids = [353];
export const modules = {
  45856: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      blankPhotoCode: () => Gt,
      reportBlankPhoto: () => et
    });
    var Lt = ht(2215),
      Rt = ht(1526),
      At = ht(97),
      bt = ht(932),
      Ut = ht(6247);

    function Gt(tt, pt, ht, Lt, Rt) {
      return `${tt}-${pt}-${null===ht?"noloss":ht>=Lt?"loss_photo":`loss_${(0,Ut.g)(Lt-ht)}`}-${Rt}`
    }

    function et(tt, pt, ht, Ut) {
      var et, kt;
      const mt = (0, At.getOperatingSystem)(),
        Tt = "ios" === mt ? `ios_${(0,bt.e)()}` : mt,
        Ot = Gt(null !== (et = null === (kt = (0, Rt.O)().gameRender()) || void 0 === kt ? void 0 : kt.renderer) && void 0 !== et ? et : "unknown", Tt, Ut, ht, pt);
      (0, Lt.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${tt} times on ${(0,At.getBrowserName)()}, then ${pt}`), Ot)
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);