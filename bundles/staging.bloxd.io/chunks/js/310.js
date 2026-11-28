export const id = 310;
export const ids = [310];
export const modules = {
  42891: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      blankPhotoCode: () => Qt,
      reportBlankPhoto: () => Ct
    });
    var dt = bt(1908),
      qt = bt(1340),
      Kt = bt(75),
      Wt = bt(285),
      Dt = bt(5140);

    function Qt(tt, jt, bt, dt, qt) {
      return `${tt}-${jt}-${null===bt?"noloss":bt>=dt?"loss_photo":`loss_${(0,Dt.e)(dt-bt)}`}-${qt}`
    }

    function Ct(tt, jt, bt, Dt) {
      var Ct, Jt;
      const Vt = (0, Kt.getOperatingSystem)(),
        pt = "ios" === Vt ? `ios_${(0,Wt.d)()}` : Vt,
        It = Qt(null !== (Ct = null === (Jt = (0, qt.J)().gameRender()) || void 0 === Jt ? void 0 : Jt.renderer) && void 0 !== Ct ? Ct : "unknown", pt, Dt, bt, jt);
      (0, dt.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${tt} times on ${(0,Kt.getBrowserName)()}, then ${jt}`), It)
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);