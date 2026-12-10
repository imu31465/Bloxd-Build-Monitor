export const id = 316;
export const ids = [316];
export const modules = {
  42419: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      blankPhotoCode: () => af,
      reportBlankPhoto: () => df
    });
    var bf = If(2200),
      ef = If(1490),
      Lf = If(99),
      nf = If(963),
      Ef = If(6181);

    function af(ff, tf, If, bf, ef) {
      return `${ff}-${tf}-${null===If?"noloss":If>=bf?"loss_photo":`loss_${(0,Ef.g)(bf-If)}`}-${ef}`
    }

    function df(ff, tf, If, Ef) {
      var df, sf;
      const Df = (0, Lf.getOperatingSystem)(),
        zf = "ios" === Df ? `ios_${(0,nf.d)()}` : Df,
        uf = af(null !== (df = null === (sf = (0, ef.R)().gameRender()) || void 0 === sf ? void 0 : sf.renderer) && void 0 !== df ? df : "unknown", zf, Ef, If, tf);
      (0, bf.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${ff} times on ${(0,Lf.getBrowserName)()}, then ${tf}`), uf)
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);