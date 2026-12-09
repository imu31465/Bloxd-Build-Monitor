export const id = 349;
export const ids = [349];
export const modules = {
  45487: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      blankPhotoCode: () => Ye,
      reportBlankPhoto: () => re
    });
    var le = je(2174),
      Me = je(1532),
      ae = je(117),
      Re = je(931),
      ne = je(5969);

    function Ye(ee, Qe, je, le, Me) {
      return `${ee}-${Qe}-${null===je?"noloss":je>=le?"loss_photo":`loss_${(0,ne.i)(le-je)}`}-${Me}`
    }

    function re(ee, Qe, je, ne) {
      var re, oe;
      const Ke = (0, ae.getOperatingSystem)(),
        ie = "ios" === Ke ? `ios_${(0,Re.e)()}` : Ke,
        Ae = Ye(null !== (re = null === (oe = (0, Me.ab)().gameRender()) || void 0 === oe ? void 0 : oe.renderer) && void 0 !== re ? re : "unknown", ie, ne, je, Qe);
      (0, le.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${ee} times on ${(0,ae.getBrowserName)()}, then ${Qe}`), Ae)
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);