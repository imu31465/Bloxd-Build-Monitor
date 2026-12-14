export const id = 167;
export const ids = [167];
export const modules = {
  8966: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      default: () => mT
    });
    var dT = NT(1842),
      yT = NT(78),
      rT = NT(129),
      xT = NT(1901),
      YT = NT(421),
      GT = NT(425),
      oT = NT(2341);
    const VT = new URL(YT.n[GT.c.PRODUCTION]).origin;
    var hT = NT(1513);

    function mT() {
      const TT = (0, xT.F)();
      return (0, yT.useEffect)((() => {
        const wT = rT.currentUrl.getSearchParam("code");
        rT.currentUrl.removeSearchParam("code"), null === wT && (console.error("No authorization code found in the URL"), window.close());
        const NT = {
          type: `oauth_authentication_${TT.providerName}`,
          code: wT
        };
        for (const TT of (yT = window.location.origin) === VT ? [yT, `https://${oT.c}`] : [yT]) {
          var dT;
          null === (dT = window.opener) || void 0 === dT || dT.postMessage(NT, TT)
        }
        var yT;
        setTimeout((() => {
          window.close()
        }), 1e3)
      })), (0, hT.jsx)("div", {
        className: "AuthCallback",
        children: (0, hT.jsx)(dT.b, {
          showFace: !0,
          loading: !0
        })
      })
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);