export const id = 321;
export const ids = [321];
export const modules = {
  43869: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      blankPhotoCode: () => Fe,
      reportBlankPhoto: () => ge
    });
    var Be = Pe(2070),
      fe = Pe(1471),
      Ee = Pe(105),
      Ne = Pe(294),
      Qe = Pe(5362);

    function Fe(ee, Me, Pe, Be, fe) {
      return `${ee}-${Me}-${null===Pe?"noloss":Pe>=Be?"loss_photo":`loss_${(0,Qe.e)(Be-Pe)}`}-${fe}`
    }

    function ge(ee, Me, Pe, Qe) {
      var ge, Ue;
      const Ke = (0, Ee.getOperatingSystem)(),
        ke = "ios" === Ke ? `ios_${(0,Ne.e)()}` : Ke,
        ie = Fe(null !== (ge = null === (Ue = (0, fe.ab)().gameRender()) || void 0 === Ue ? void 0 : Ue.renderer) && void 0 !== ge ? ge : "unknown", ke, Qe, Pe, Me);
      (0, Be.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${ee} times on ${(0,Ee.getBrowserName)()}, then ${Me}`), ie)
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);