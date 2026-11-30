export const id = 315;
export const ids = [315];
export const modules = {
  43401: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      blankPhotoCode: () => LC,
      reportBlankPhoto: () => vC
    });
    var oC = lC(2033),
      aC = lC(1450),
      PC = lC(125),
      AC = lC(324),
      KC = lC(5434);

    function LC(CC, DC, lC, oC, aC) {
      return `${CC}-${DC}-${null===lC?"noloss":lC>=oC?"loss_photo":`loss_${(0,KC.k)(oC-lC)}`}-${aC}`
    }

    function vC(CC, DC, lC, KC) {
      var vC, bC;
      const cC = (0, PC.getOperatingSystem)(),
        hC = "ios" === cC ? `ios_${(0,AC.b)()}` : cC,
        kC = LC(null !== (vC = null === (bC = (0, aC.U)().gameRender()) || void 0 === bC ? void 0 : bC.renderer) && void 0 !== vC ? vC : "unknown", hC, KC, lC, DC);
      (0, oC.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${CC} times on ${(0,PC.getBrowserName)()}, then ${DC}`), kC)
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);