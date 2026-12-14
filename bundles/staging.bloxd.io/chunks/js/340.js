export const id = 340;
export const ids = [340];
export const modules = {
  43698: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      blankPhotoCode: () => VY,
      reportBlankPhoto: () => yY
    });
    var lY = bY(2345),
      HY = bY(1636),
      vY = bY(105),
      qY = bY(991),
      BY = bY(6550);

    function VY(YY, QY, bY, lY, HY) {
      return `${YY}-${QY}-${null===bY?"noloss":bY>=lY?"loss_photo":`loss_${(0,BY.g)(lY-bY)}`}-${HY}`
    }

    function yY(YY, QY, bY, BY) {
      var yY, pY;
      const ZY = (0, vY.getOperatingSystem)(),
        fY = "ios" === ZY ? `ios_${(0,qY.b)()}` : ZY,
        CY = VY(null !== (yY = null === (pY = (0, HY.Y)().gameRender()) || void 0 === pY ? void 0 : pY.renderer) && void 0 !== yY ? yY : "unknown", fY, BY, bY, QY);
      (0, lY.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${YY} times on ${(0,vY.getBrowserName)()}, then ${QY}`), CY)
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);