export const id = 322;
export const ids = [322];
export const modules = {
  43663: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      blankPhotoCode: () => kr,
      reportBlankPhoto: () => Sr
    });
    var pr = tr(2039),
      sr = tr(1437),
      Kr = tr(107),
      Cr = tr(308),
      br = tr(5502);

    function kr(rr, Lr, tr, pr, sr) {
      return `${rr}-${Lr}-${null===tr?"noloss":tr>=pr?"loss_photo":`loss_${(0,br.i)(pr-tr)}`}-${sr}`
    }

    function Sr(rr, Lr, tr, br) {
      var Sr, Rr;
      const Nr = (0, Kr.getOperatingSystem)(),
        yr = "ios" === Nr ? `ios_${(0,Cr.c)()}` : Nr,
        qr = kr(null !== (Sr = null === (Rr = (0, sr.U)().gameRender()) || void 0 === Rr ? void 0 : Rr.renderer) && void 0 !== Sr ? Sr : "unknown", yr, br, tr, Lr);
      (0, pr.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${rr} times on ${(0,Kr.getBrowserName)()}, then ${Lr}`), qr)
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);