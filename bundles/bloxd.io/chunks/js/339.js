export const id = 339;
export const ids = [339];
export const modules = {
  44432: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      blankPhotoCode: () => bF,
      reportBlankPhoto: () => oF
    });
    var KF = IF(2065),
      sF = IF(1509),
      AF = IF(120),
      uF = IF(949),
      iF = IF(5697);

    function bF(FF, cF, IF, KF, sF) {
      return `${FF}-${cF}-${null===IF?"noloss":IF>=KF?"loss_photo":`loss_${(0,iF.g)(KF-IF)}`}-${sF}`
    }

    function oF(FF, cF, IF, iF) {
      var oF, rF;
      const GF = (0, AF.getOperatingSystem)(),
        kF = "ios" === GF ? `ios_${(0,uF.d)()}` : GF,
        QF = bF(null !== (oF = null === (rF = (0, sF.U)().gameRender()) || void 0 === rF ? void 0 : rF.renderer) && void 0 !== oF ? oF : "unknown", kF, iF, IF, cF);
      (0, KF.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${FF} times on ${(0,AF.getBrowserName)()}, then ${cF}`), QF)
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);