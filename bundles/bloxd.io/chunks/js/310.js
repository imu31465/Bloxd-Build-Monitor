export const id = 310;
export const ids = [310];
export const modules = {
  43072: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      blankPhotoCode: () => iX,
      reportBlankPhoto: () => LX
    });
    var fX = CX(1961),
      aX = CX(1400),
      nX = CX(104),
      AX = CX(326),
      oX = CX(5071);

    function iX(XX, RX, CX, fX, aX) {
      return `${XX}-${RX}-${null===CX?"noloss":CX>=fX?"loss_photo":`loss_${(0,oX.e)(fX-CX)}`}-${aX}`
    }

    function LX(XX, RX, CX, oX) {
      var LX, cX;
      const dX = (0, nX.getOperatingSystem)(),
        hX = "ios" === dX ? `ios_${(0,AX.b)()}` : dX,
        PX = iX(null !== (LX = null === (cX = (0, aX.M)().gameRender()) || void 0 === cX ? void 0 : cX.renderer) && void 0 !== LX ? LX : "unknown", hX, oX, CX, RX);
      (0, fX.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${XX} times on ${(0,nX.getBrowserName)()}, then ${RX}`), PX)
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);