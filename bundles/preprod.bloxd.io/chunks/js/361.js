export const id = 361;
export const ids = [361];
export const modules = {
  45140: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      blankPhotoCode: () => wI,
      reportBlankPhoto: () => MI
    });
    var pI = iI(2462),
      rI = iI(1689),
      mI = iI(114),
      EI = iI(998),
      gI = iI(6920);

    function wI(II, JI, iI, pI, rI) {
      return `${II}-${JI}-${null===iI?"noloss":iI>=pI?"loss_photo":`loss_${(0,gI.m)(pI-iI)}`}-${rI}`
    }

    function MI(II, JI, iI, gI) {
      var MI, uI;
      const xI = (0, mI.getOperatingSystem)(),
        kI = "ios" === xI ? `ios_${(0,EI.e)()}` : xI,
        eI = wI(null !== (MI = null === (uI = (0, rI.$)().gameRender()) || void 0 === uI ? void 0 : uI.renderer) && void 0 !== MI ? MI : "unknown", kI, gI, iI, JI);
      (0, pI.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${II} times on ${(0,mI.getBrowserName)()}, then ${JI}`), eI)
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);