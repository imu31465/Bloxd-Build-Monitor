export const id = 360;
export const ids = [360];
export const modules = {
  44707: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      blankPhotoCode: () => kO,
      reportBlankPhoto: () => aO
    });
    var TO = MO(2386),
      SO = MO(1624),
      HO = MO(96),
      IO = MO(915),
      uO = MO(6862);

    function kO(OO, DO, MO, TO, SO) {
      return `${OO}-${DO}-${null===MO?"noloss":MO>=TO?"loss_photo":`loss_${(0,uO.f)(TO-MO)}`}-${SO}`
    }

    function aO(OO, DO, MO, uO) {
      var aO, QO;
      const LO = (0, HO.getOperatingSystem)(),
        gO = "ios" === LO ? `ios_${(0,IO.b)()}` : LO,
        zO = kO(null !== (aO = null === (QO = (0, SO.fb)().gameRender()) || void 0 === QO ? void 0 : QO.renderer) && void 0 !== aO ? aO : "unknown", gO, uO, MO, DO);
      (0, TO.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${OO} times on ${(0,HO.getBrowserName)()}, then ${DO}`), zO)
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);