export const id = 355;
export const ids = [355];
export const modules = {
  44728: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      blankPhotoCode: () => uD,
      reportBlankPhoto: () => pD
    });
    var kD = FD(2522),
      sD = FD(1578),
      UD = FD(105),
      xD = FD(938),
      dD = FD(6632);

    function uD(DD, JD, FD, kD, sD) {
      return `${DD}-${JD}-${null===FD?"noloss":FD>=kD?"loss_photo":`loss_${(0,dD.j)(kD-FD)}`}-${sD}`
    }

    function pD(DD, JD, FD, dD) {
      var pD, zD;
      const jD = (0, UD.getOperatingSystem)(),
        tD = "ios" === jD ? `ios_${(0,xD.c)()}` : jD,
        eD = uD(null !== (pD = null === (zD = (0, sD.ab)().gameRender()) || void 0 === zD ? void 0 : zD.renderer) && void 0 !== pD ? pD : "unknown", tD, dD, FD, JD);
      (0, kD.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${DD} times on ${(0,UD.getBrowserName)()}, then ${JD}`), eD)
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);