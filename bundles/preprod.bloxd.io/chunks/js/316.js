export const id = 316;
export const ids = [316];
export const modules = {
  42450: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      blankPhotoCode: () => Rr,
      reportBlankPhoto: () => gr
    });
    var mr = or(2136),
      xr = or(1443),
      Vr = or(103),
      Zr = or(917),
      dr = or(6194);

    function Rr(rr, Wr, or, mr, xr) {
      return `${rr}-${Wr}-${null===or?"noloss":or>=mr?"loss_photo":`loss_${(0,dr.h)(mr-or)}`}-${xr}`
    }

    function gr(rr, Wr, or, dr) {
      var gr, Xr;
      const nr = (0, Vr.getOperatingSystem)(),
        Sr = "ios" === nr ? `ios_${(0,Zr.e)()}` : nr,
        Er = Rr(null !== (gr = null === (Xr = (0, xr.Y)().gameRender()) || void 0 === Xr ? void 0 : Xr.renderer) && void 0 !== gr ? gr : "unknown", Sr, dr, or, Wr);
      (0, mr.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${rr} times on ${(0,Vr.getBrowserName)()}, then ${Wr}`), Er)
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);