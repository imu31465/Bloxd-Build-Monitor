export const id = 340;
export const ids = [340];
export const modules = {
  43449: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      blankPhotoCode: () => ap,
      reportBlankPhoto: () => Bp
    });
    var Zp = gp(2397),
      Tp = gp(1678),
      zp = gp(106),
      Op = gp(1008),
      Dp = gp(6564);

    function ap(pp, op, gp, Zp, Tp) {
      return `${pp}-${op}-${null===gp?"noloss":gp>=Zp?"loss_photo":`loss_${(0,Dp.i)(Zp-gp)}`}-${Tp}`
    }

    function Bp(pp, op, gp, Dp) {
      var Bp, Ip;
      const lp = (0, zp.getOperatingSystem)(),
        bp = "ios" === lp ? `ios_${(0,Op.b)()}` : lp,
        jp = ap(null !== (Bp = null === (Ip = (0, Tp.N)().gameRender()) || void 0 === Ip ? void 0 : Ip.renderer) && void 0 !== Bp ? Bp : "unknown", bp, Dp, gp, op);
      (0, Zp.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${pp} times on ${(0,zp.getBrowserName)()}, then ${op}`), jp)
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);