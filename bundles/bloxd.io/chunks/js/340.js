export const id = 340;
export const ids = [340];
export const modules = {
  43393: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      blankPhotoCode: () => BO,
      reportBlankPhoto: () => HO
    });
    var kO = EO(2195),
      LO = EO(1478),
      zO = EO(92),
      nO = EO(874),
      dO = EO(6370);

    function BO(OO, yO, EO, kO, LO) {
      return `${OO}-${yO}-${null===EO?"noloss":EO>=kO?"loss_photo":`loss_${(0,dO.j)(kO-EO)}`}-${LO}`
    }

    function HO(OO, yO, EO, dO) {
      var HO, QO;
      const hO = (0, zO.getOperatingSystem)(),
        VO = "ios" === hO ? `ios_${(0,nO.b)()}` : hO,
        tO = BO(null !== (HO = null === (QO = (0, LO.T)().gameRender()) || void 0 === QO ? void 0 : QO.renderer) && void 0 !== HO ? HO : "unknown", VO, dO, EO, yO);
      (0, kO.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${OO} times on ${(0,zO.getBrowserName)()}, then ${yO}`), tO)
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);