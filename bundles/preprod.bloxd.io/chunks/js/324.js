export const id = 324;
export const ids = [324];
export const modules = {
  44158: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      blankPhotoCode: () => gV,
      reportBlankPhoto: () => jV
    });
    var tV = PV(2114),
      pV = PV(1470),
      fV = PV(112),
      IV = PV(328),
      SV = PV(5678);

    function gV(VV, XV, PV, tV, pV) {
      return `${VV}-${XV}-${null===PV?"noloss":PV>=tV?"loss_photo":`loss_${(0,SV.l)(tV-PV)}`}-${pV}`
    }

    function jV(VV, XV, PV, SV) {
      var jV, ZV;
      const cV = (0, fV.getOperatingSystem)(),
        bV = "ios" === cV ? `ios_${(0,IV.c)()}` : cV,
        kV = gV(null !== (jV = null === (ZV = (0, pV.O)().gameRender()) || void 0 === ZV ? void 0 : ZV.renderer) && void 0 !== jV ? jV : "unknown", bV, SV, PV, XV);
      (0, tV.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${VV} times on ${(0,fV.getBrowserName)()}, then ${XV}`), kV)
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);