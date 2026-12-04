export const id = 339;
export const ids = [339];
export const modules = {
  44542: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      blankPhotoCode: () => vs,
      reportBlankPhoto: () => Fs
    });
    var Ps = qs(2168),
      as = qs(1576),
      Ys = qs(90),
      bs = qs(976),
      gs = qs(5737);

    function vs(ss, Ms, qs, Ps, as) {
      return `${ss}-${Ms}-${null===qs?"noloss":qs>=Ps?"loss_photo":`loss_${(0,gs.l)(Ps-qs)}`}-${as}`
    }

    function Fs(ss, Ms, qs, gs) {
      var Fs, zs;
      const Xs = (0, Ys.getOperatingSystem)(),
        ds = "ios" === Xs ? `ios_${(0,bs.c)()}` : Xs,
        os = vs(null !== (Fs = null === (zs = (0, as.Z)().gameRender()) || void 0 === zs ? void 0 : zs.renderer) && void 0 !== Fs ? Fs : "unknown", ds, gs, qs, Ms);
      (0, Ps.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${ss} times on ${(0,Ys.getBrowserName)()}, then ${Ms}`), os)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);