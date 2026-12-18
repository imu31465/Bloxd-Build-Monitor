export const id = 362;
export const ids = [362];
export const modules = {
  44582: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      blankPhotoCode: () => le,
      reportBlankPhoto: () => se
    });
    var Me = Ne(2429),
      qe = Ne(1668),
      ye = Ne(99),
      Ye = Ne(973),
      te = Ne(6899);

    function le(ee, Pe, Ne, Me, qe) {
      return `${ee}-${Pe}-${null===Ne?"noloss":Ne>=Me?"loss_photo":`loss_${(0,te.i)(Me-Ne)}`}-${qe}`
    }

    function se(ee, Pe, Ne, te) {
      var se, Qe;
      const xe = (0, ye.getOperatingSystem)(),
        Re = "ios" === xe ? `ios_${(0,Ye.c)()}` : xe,
        Le = le(null !== (se = null === (Qe = (0, qe.eb)().gameRender()) || void 0 === Qe ? void 0 : Qe.renderer) && void 0 !== se ? se : "unknown", Re, te, Ne, Pe);
      (0, Me.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${ee} times on ${(0,ye.getBrowserName)()}, then ${Pe}`), Le)
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);