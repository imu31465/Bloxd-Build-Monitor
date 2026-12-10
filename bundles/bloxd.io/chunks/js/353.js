export const id = 353;
export const ids = [353];
export const modules = {
  45780: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      blankPhotoCode: () => HN,
      reportBlankPhoto: () => FN
    });
    var tN = eN(2196),
      ON = eN(1542),
      VN = eN(125),
      uN = eN(954),
      KN = eN(6336);

    function HN(NN, nN, eN, tN, ON) {
      return `${NN}-${nN}-${null===eN?"noloss":eN>=tN?"loss_photo":`loss_${(0,KN.i)(tN-eN)}`}-${ON}`
    }

    function FN(NN, nN, eN, KN) {
      var FN, fN;
      const rN = (0, VN.getOperatingSystem)(),
        dN = "ios" === rN ? `ios_${(0,uN.b)()}` : rN,
        LN = HN(null !== (FN = null === (fN = (0, ON.W)().gameRender()) || void 0 === fN ? void 0 : fN.renderer) && void 0 !== FN ? FN : "unknown", dN, KN, eN, nN);
      (0, tN.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${NN} times on ${(0,VN.getBrowserName)()}, then ${nN}`), LN)
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);