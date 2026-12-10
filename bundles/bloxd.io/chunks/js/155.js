export const id = 155;
export const ids = [155];
export const modules = {
  9027: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      default: () => dN
    });
    var tN = eN(1811),
      ON = eN(77),
      VN = eN(133),
      uN = eN(1886),
      KN = eN(429),
      HN = eN(435),
      FN = eN(1060);
    const fN = new URL(KN.r[HN.c.PRODUCTION]).origin;
    var rN = eN(1521);

    function dN() {
      const NN = (0, uN.I)();
      return (0, ON.useEffect)((() => {
        const nN = VN.currentUrl.getSearchParam("code");
        VN.currentUrl.removeSearchParam("code"), null === nN && (console.error("No authorization code found in the URL"), window.close());
        const eN = {
          type: `oauth_authentication_${NN.providerName}`,
          code: nN
        };
        for (const NN of (ON = window.location.origin) === fN ? [ON, `https://${FN.c}`] : [ON]) {
          var tN;
          null === (tN = window.opener) || void 0 === tN || tN.postMessage(eN, NN)
        }
        var ON;
        setTimeout((() => {
          window.close()
        }), 1e3)
      })), (0, rN.jsx)("div", {
        className: "AuthCallback",
        children: (0, rN.jsx)(tN.c, {
          showFace: !0,
          loading: !0
        })
      })
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);