export const id = 315;
export const ids = [315];
export const modules = {
  43288: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      blankPhotoCode: () => Fs,
      reportBlankPhoto: () => vs
    });
    var Ts = fs(1949),
      ws = fs(1380),
      Ds = fs(101),
      Ks = fs(288),
      ls = fs(5436);

    function Fs(ss, Qs, fs, Ts, ws) {
      return `${ss}-${Qs}-${null===fs?"noloss":fs>=Ts?"loss_photo":`loss_${(0,ls.j)(Ts-fs)}`}-${ws}`
    }

    function vs(ss, Qs, fs, ls) {
      var vs, Us;
      const Hs = (0, Ds.getOperatingSystem)(),
        as = "ios" === Hs ? `ios_${(0,Ks.c)()}` : Hs,
        Bs = Fs(null !== (vs = null === (Us = (0, ws.V)().gameRender()) || void 0 === Us ? void 0 : Us.renderer) && void 0 !== vs ? vs : "unknown", as, ls, fs, Qs);
      (0, Ts.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${ss} times on ${(0,Ds.getBrowserName)()}, then ${Qs}`), Bs)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);