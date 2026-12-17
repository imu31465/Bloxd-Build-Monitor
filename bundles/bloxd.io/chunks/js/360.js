export const id = 360;
export const ids = [360];
export const modules = {
  45048: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      blankPhotoCode: () => TU,
      reportBlankPhoto: () => wU
    });
    var nU = eU(2471),
      FU = eU(1679),
      OU = eU(113),
      pU = eU(986),
      KU = eU(7025);

    function TU(UU, jU, eU, nU, FU) {
      return `${UU}-${jU}-${null===eU?"noloss":eU>=nU?"loss_photo":`loss_${(0,KU.i)(nU-eU)}`}-${FU}`
    }

    function wU(UU, jU, eU, KU) {
      var wU, qU;
      const uU = (0, OU.getOperatingSystem)(),
        AU = "ios" === uU ? `ios_${(0,pU.e)()}` : uU,
        lU = TU(null !== (wU = null === (qU = (0, FU._)().gameRender()) || void 0 === qU ? void 0 : qU.renderer) && void 0 !== wU ? wU : "unknown", AU, KU, eU, jU);
      (0, nU.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${UU} times on ${(0,OU.getBrowserName)()}, then ${jU}`), lU)
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);