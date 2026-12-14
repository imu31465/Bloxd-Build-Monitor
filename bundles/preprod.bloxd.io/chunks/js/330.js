export const id = 330;
export const ids = [330];
export const modules = {
  42379: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      blankPhotoCode: () => GT,
      reportBlankPhoto: () => oT
    });
    var dT = NT(2279),
      yT = NT(1553),
      rT = NT(120),
      xT = NT(949),
      YT = NT(6385);

    function GT(TT, wT, NT, dT, yT) {
      return `${TT}-${wT}-${null===NT?"noloss":NT>=dT?"loss_photo":`loss_${(0,YT.j)(dT-NT)}`}-${yT}`
    }

    function oT(TT, wT, NT, YT) {
      var oT, VT;
      const hT = (0, rT.getOperatingSystem)(),
        mT = "ios" === hT ? `ios_${(0,xT.b)()}` : hT,
        WT = GT(null !== (oT = null === (VT = (0, yT.$)().gameRender()) || void 0 === VT ? void 0 : VT.renderer) && void 0 !== oT ? oT : "unknown", mT, YT, NT, wT);
      (0, dT.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${TT} times on ${(0,rT.getBrowserName)()}, then ${wT}`), WT)
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);