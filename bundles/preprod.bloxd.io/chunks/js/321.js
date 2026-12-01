export const id = 321;
export const ids = [321];
export const modules = {
  43675: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      blankPhotoCode: () => KF,
      reportBlankPhoto: () => zF
    });
    var HF = pF(2038),
      oF = pF(1446),
      vF = pF(84),
      WF = pF(282),
      tF = pF(5526);

    function KF(FF, jF, pF, HF, oF) {
      return `${FF}-${jF}-${null===pF?"noloss":pF>=HF?"loss_photo":`loss_${(0,tF.h)(HF-pF)}`}-${oF}`
    }

    function zF(FF, jF, pF, tF) {
      var zF, CF;
      const qF = (0, vF.getOperatingSystem)(),
        gF = "ios" === qF ? `ios_${(0,WF.b)()}` : qF,
        iF = KF(null !== (zF = null === (CF = (0, oF.U)().gameRender()) || void 0 === CF ? void 0 : CF.renderer) && void 0 !== zF ? zF : "unknown", gF, tF, pF, jF);
      (0, HF.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${FF} times on ${(0,vF.getBrowserName)()}, then ${jF}`), iF)
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);