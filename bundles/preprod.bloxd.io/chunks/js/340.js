export const id = 340;
export const ids = [340];
export const modules = {
  44789: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      blankPhotoCode: () => rs,
      reportBlankPhoto: () => Es
    });
    var fs = xs(2156),
      Bs = xs(1536),
      Gs = xs(117),
      Ys = xs(925),
      Xs = xs(5770);

    function rs(ss, ds, xs, fs, Bs) {
      return `${ss}-${ds}-${null===xs?"noloss":xs>=fs?"loss_photo":`loss_${(0,Xs.j)(fs-xs)}`}-${Bs}`
    }

    function Es(ss, ds, xs, Xs) {
      var Es, qs;
      const Ns = (0, Gs.getOperatingSystem)(),
        Ks = "ios" === Ns ? `ios_${(0,Ys.b)()}` : Ns,
        ws = rs(null !== (Es = null === (qs = (0, Bs.bb)().gameRender()) || void 0 === qs ? void 0 : qs.renderer) && void 0 !== Es ? Es : "unknown", Ks, Xs, xs, ds);
      (0, fs.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${ss} times on ${(0,Gs.getBrowserName)()}, then ${ds}`), ws)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);