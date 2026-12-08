export const id = 349;
export const ids = [349];
export const modules = {
  45577: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      blankPhotoCode: () => lP,
      reportBlankPhoto: () => wP
    });
    var AP = RP(2216),
      fP = RP(1554),
      sP = RP(115),
      SP = RP(970),
      GP = RP(6006);

    function lP(PP, JP, RP, AP, fP) {
      return `${PP}-${JP}-${null===RP?"noloss":RP>=AP?"loss_photo":`loss_${(0,GP.g)(AP-RP)}`}-${fP}`
    }

    function wP(PP, JP, RP, GP) {
      var wP, IP;
      const gP = (0, sP.getOperatingSystem)(),
        jP = "ios" === gP ? `ios_${(0,SP.c)()}` : gP,
        vP = lP(null !== (wP = null === (IP = (0, fP.U)().gameRender()) || void 0 === IP ? void 0 : IP.renderer) && void 0 !== wP ? wP : "unknown", jP, GP, RP, JP);
      (0, AP.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${PP} times on ${(0,sP.getBrowserName)()}, then ${JP}`), vP)
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);