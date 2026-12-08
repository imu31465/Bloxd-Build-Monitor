export const id = 155;
export const ids = [155];
export const modules = {
  8632: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      default: () => jP
    });
    var AP = RP(1797),
      fP = RP(71),
      sP = RP(127),
      SP = RP(1871),
      GP = RP(436),
      lP = RP(445),
      wP = RP(1054);
    const IP = new URL(GP.l[lP.c.PRODUCTION]).origin;
    var gP = RP(1536);

    function jP() {
      const PP = (0, SP.A)();
      return (0, fP.useEffect)((() => {
        const JP = sP.currentUrl.getSearchParam("code");
        sP.currentUrl.removeSearchParam("code"), null === JP && (console.error("No authorization code found in the URL"), window.close());
        const RP = {
          type: `oauth_authentication_${PP.providerName}`,
          code: JP
        };
        for (const PP of (fP = window.location.origin) === IP ? [fP, `https://${wP.e}`] : [fP]) {
          var AP;
          null === (AP = window.opener) || void 0 === AP || AP.postMessage(RP, PP)
        }
        var fP;
        setTimeout((() => {
          window.close()
        }), 1e3)
      })), (0, gP.jsx)("div", {
        className: "AuthCallback",
        children: (0, gP.jsx)(AP.b, {
          showFace: !0,
          loading: !0
        })
      })
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);