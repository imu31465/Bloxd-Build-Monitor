export const id = 355;
export const ids = [355];
export const modules = {
  45315: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      blankPhotoCode: () => Gk,
      reportBlankPhoto: () => Vk
    });
    var Xk = Ck(2534),
      Sk = Ck(1635),
      Tk = Ck(116),
      wk = Ck(959),
      ik = Ck(7568);

    function Gk(kk, ek, Ck, Xk, Sk) {
      return `${kk}-${ek}-${null===Ck?"noloss":Ck>=Xk?"loss_photo":`loss_${(0,ik.h)(Xk-Ck)}`}-${Sk}`
    }

    function Vk(kk, ek, Ck, ik) {
      var Vk, Yk;
      const dk = (0, Tk.getOperatingSystem)(),
        uk = "ios" === dk ? `ios_${(0,wk.e)()}` : dk,
        Kk = Gk(null !== (Vk = null === (Yk = (0, Sk.sb)().gameRender()) || void 0 === Yk ? void 0 : Yk.renderer) && void 0 !== Vk ? Vk : "unknown", uk, ik, Ck, ek);
      (0, Xk.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${kk} times on ${(0,Tk.getBrowserName)()}, then ${ek}`), Kk)
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);