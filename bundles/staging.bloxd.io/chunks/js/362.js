export const id = 362;
export const ids = [362];
export const modules = {
  44746: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      blankPhotoCode: () => ck,
      reportBlankPhoto: () => yk
    });
    var rk = jk(2421),
      Yk = jk(1663),
      Qk = jk(117),
      wk = jk(989),
      Tk = jk(6886);

    function ck(kk, Rk, jk, rk, Yk) {
      return `${kk}-${Rk}-${null===jk?"noloss":jk>=rk?"loss_photo":`loss_${(0,Tk.i)(rk-jk)}`}-${Yk}`
    }

    function yk(kk, Rk, jk, Tk) {
      var yk, Uk;
      const Ak = (0, Qk.getOperatingSystem)(),
        Ck = "ios" === Ak ? `ios_${(0,wk.c)()}` : Ak,
        Ek = ck(null !== (yk = null === (Uk = (0, Yk.jb)().gameRender()) || void 0 === Uk ? void 0 : Uk.renderer) && void 0 !== yk ? yk : "unknown", Ck, Tk, jk, Rk);
      (0, rk.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${kk} times on ${(0,Qk.getBrowserName)()}, then ${Rk}`), Ek)
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);