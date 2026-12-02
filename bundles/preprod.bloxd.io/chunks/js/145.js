export const id = 145;
export const ids = [145];
export const modules = {
  8036: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      default: () => bV
    });
    var tV = PV(1593),
      pV = PV(70),
      fV = PV(121),
      IV = PV(1807),
      SV = PV(1382),
      gV = PV(396),
      jV = PV(701);
    const ZV = new URL(SV.q[gV.d.PRODUCTION]).origin;
    var cV = PV(1452);

    function bV() {
      const VV = (0, IV.x)();
      return (0, pV.useEffect)((() => {
        const XV = fV.currentUrl.getSearchParam("code");
        fV.currentUrl.removeSearchParam("code"), null === XV && (console.error("No authorization code found in the URL"), window.close());
        const PV = {
          type: `oauth_authentication_${VV.providerName}`,
          code: XV
        };
        for (const VV of (pV = window.location.origin) === ZV ? [pV, `https://${jV.d}`] : [pV]) {
          var tV;
          null === (tV = window.opener) || void 0 === tV || tV.postMessage(PV, VV)
        }
        var pV;
        setTimeout((() => {
          window.close()
        }), 1e3)
      })), (0, cV.jsx)("div", {
        className: "AuthCallback",
        children: (0, cV.jsx)(tV.d, {
          showFace: !0,
          loading: !0
        })
      })
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);