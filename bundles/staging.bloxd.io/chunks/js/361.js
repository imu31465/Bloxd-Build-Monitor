export const id = 361;
export const ids = [361];
export const modules = {
  44586: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      blankPhotoCode: () => ow,
      reportBlankPhoto: () => Lw
    });
    var Fw = Uw(2414),
      Dw = Uw(1644),
      uw = Uw(127),
      jw = Uw(1002),
      pw = Uw(6851);

    function ow(ww, Pw, Uw, Fw, Dw) {
      return `${ww}-${Pw}-${null===Uw?"noloss":Uw>=Fw?"loss_photo":`loss_${(0,pw.h)(Fw-Uw)}`}-${Dw}`
    }

    function Lw(ww, Pw, Uw, pw) {
      var Lw, Kw;
      const tw = (0, uw.getOperatingSystem)(),
        ew = "ios" === tw ? `ios_${(0,jw.c)()}` : tw,
        Qw = ow(null !== (Lw = null === (Kw = (0, Dw.eb)().gameRender()) || void 0 === Kw ? void 0 : Kw.renderer) && void 0 !== Lw ? Lw : "unknown", ew, pw, Uw, Pw);
      (0, Fw.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${ww} times on ${(0,uw.getBrowserName)()}, then ${Pw}`), Qw)
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);