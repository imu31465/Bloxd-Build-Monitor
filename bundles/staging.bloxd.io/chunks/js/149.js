export const id = 149;
export const ids = [149];
export const modules = {
  8231: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      default: () => WU
    });
    var tU = FU(1811),
      aU = FU(55),
      gU = FU(112),
      pU = FU(1872),
      nU = FU(1474),
      NU = FU(371),
      dU = FU(755);
    const AU = new URL(nU.p[NU.e.PRODUCTION]).origin;
    var oU = FU(1548);

    function WU() {
      const UU = (0, pU.D)();
      return (0, aU.useEffect)((() => {
        const uU = gU.currentUrl.getSearchParam("code");
        gU.currentUrl.removeSearchParam("code"), null === uU && (console.error("No authorization code found in the URL"), window.close());
        const FU = {
          type: `oauth_authentication_${UU.providerName}`,
          code: uU
        };
        for (const UU of (aU = window.location.origin) === AU ? [aU, `https://${dU.b}`] : [aU]) {
          var tU;
          null === (tU = window.opener) || void 0 === tU || tU.postMessage(FU, UU)
        }
        var aU;
        setTimeout((() => {
          window.close()
        }), 1e3)
      })), (0, oU.jsx)("div", {
        className: "AuthCallback",
        children: (0, oU.jsx)(tU.d, {
          showFace: !0,
          loading: !0
        })
      })
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);