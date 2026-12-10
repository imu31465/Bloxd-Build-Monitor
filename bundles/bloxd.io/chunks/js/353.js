export const id = 353;
export const ids = [353];
export const modules = {
  45500: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      blankPhotoCode: () => bs,
      reportBlankPhoto: () => os
    });
    var us = Gs(2132),
      ns = Gs(1505),
      cs = Gs(100),
      Es = Gs(905),
      Ks = Gs(6164);

    function bs(ss, ws, Gs, us, ns) {
      return `${ss}-${ws}-${null===Gs?"noloss":Gs>=us?"loss_photo":`loss_${(0,Ks.g)(us-Gs)}`}-${ns}`
    }

    function os(ss, ws, Gs, Ks) {
      var os, Zs;
      const Us = (0, cs.getOperatingSystem)(),
        Ps = "ios" === Us ? `ios_${(0,Es.c)()}` : Us,
        xs = bs(null !== (os = null === (Zs = (0, ns.cb)().gameRender()) || void 0 === Zs ? void 0 : Zs.renderer) && void 0 !== os ? os : "unknown", Ps, Ks, Gs, ws);
      (0, us.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${ss} times on ${(0,cs.getBrowserName)()}, then ${ws}`), xs)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);