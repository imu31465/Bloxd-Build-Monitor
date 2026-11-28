export const id = 310;
export const ids = [310];
export const modules = {
  43037: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      blankPhotoCode: () => xJ,
      reportBlankPhoto: () => FJ
    });
    var eJ = cJ(1911),
      sJ = cJ(1332),
      nJ = cJ(80),
      WJ = cJ(304),
      PJ = cJ(5188);

    function xJ(JJ, ZJ, cJ, eJ, sJ) {
      return `${JJ}-${ZJ}-${null===cJ?"noloss":cJ>=eJ?"loss_photo":`loss_${(0,PJ.l)(eJ-cJ)}`}-${sJ}`
    }

    function FJ(JJ, ZJ, cJ, PJ) {
      var FJ, iJ;
      const hJ = (0, nJ.getOperatingSystem)(),
        SJ = "ios" === hJ ? `ios_${(0,WJ.c)()}` : hJ,
        RJ = xJ(null !== (FJ = null === (iJ = (0, sJ.N)().gameRender()) || void 0 === iJ ? void 0 : iJ.renderer) && void 0 !== FJ ? FJ : "unknown", SJ, PJ, cJ, ZJ);
      (0, eJ.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${JJ} times on ${(0,nJ.getBrowserName)()}, then ${ZJ}`), RJ)
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);