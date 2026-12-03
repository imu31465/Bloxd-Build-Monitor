export const id = 340;
export const ids = [340];
export const modules = {
  44831: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      blankPhotoCode: () => NU,
      reportBlankPhoto: () => dU
    });
    var tU = FU(2204),
      aU = FU(1576),
      gU = FU(101),
      pU = FU(318),
      nU = FU(5902);

    function NU(UU, uU, FU, tU, aU) {
      return `${UU}-${uU}-${null===FU?"noloss":FU>=tU?"loss_photo":`loss_${(0,nU.e)(tU-FU)}`}-${aU}`
    }

    function dU(UU, uU, FU, nU) {
      var dU, AU;
      const oU = (0, gU.getOperatingSystem)(),
        WU = "ios" === oU ? `ios_${(0,pU.b)()}` : oU,
        KU = NU(null !== (dU = null === (AU = (0, aU.O)().gameRender()) || void 0 === AU ? void 0 : AU.renderer) && void 0 !== dU ? dU : "unknown", WU, nU, FU, uU);
      (0, tU.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${UU} times on ${(0,gU.getBrowserName)()}, then ${uU}`), KU)
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);