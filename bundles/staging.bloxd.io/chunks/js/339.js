export const id = 339;
export const ids = [339];
export const modules = {
  44597: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      blankPhotoCode: () => zs,
      reportBlankPhoto: () => hs
    });
    var ks = ts(2126),
      os = ts(1540),
      Es = ts(91),
      Ps = ts(904),
      Os = ts(5809);

    function zs(ss, Cs, ts, ks, os) {
      return `${ss}-${Cs}-${null===ts?"noloss":ts>=ks?"loss_photo":`loss_${(0,Os.e)(ks-ts)}`}-${os}`
    }

    function hs(ss, Cs, ts, Os) {
      var hs, ps;
      const xs = (0, Es.getOperatingSystem)(),
        Ds = "ios" === xs ? `ios_${(0,Ps.b)()}` : xs,
        qs = zs(null !== (hs = null === (ps = (0, os.V)().gameRender()) || void 0 === ps ? void 0 : ps.renderer) && void 0 !== hs ? hs : "unknown", Ds, Os, ts, Cs);
      (0, ks.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${ss} times on ${(0,Es.getBrowserName)()}, then ${Cs}`), qs)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);