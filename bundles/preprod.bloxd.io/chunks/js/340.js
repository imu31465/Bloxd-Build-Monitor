export const id = 340;
export const ids = [340];
export const modules = {
  44659: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      blankPhotoCode: () => MI,
      reportBlankPhoto: () => OI
    });
    var WI = sI(2254),
      QI = sI(1605),
      TI = sI(117),
      eI = sI(350),
      gI = sI(5865);

    function MI(II, RI, sI, WI, QI) {
      return `${II}-${RI}-${null===sI?"noloss":sI>=WI?"loss_photo":`loss_${(0,gI.k)(WI-sI)}`}-${QI}`
    }

    function OI(II, RI, sI, gI) {
      var OI, lI;
      const AI = (0, TI.getOperatingSystem)(),
        cI = "ios" === AI ? `ios_${(0,eI.c)()}` : AI,
        zI = MI(null !== (OI = null === (lI = (0, QI.ab)().gameRender()) || void 0 === lI ? void 0 : lI.renderer) && void 0 !== OI ? OI : "unknown", cI, gI, sI, RI);
      (0, WI.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${II} times on ${(0,TI.getBrowserName)()}, then ${RI}`), zI)
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);