export const id = 168;
export const ids = [168];
export const modules = {
  9364: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      default: () => fY
    });
    var lY = bY(1914),
      HY = bY(64),
      vY = bY(118),
      qY = bY(1976),
      BY = bY(432),
      VY = bY(438),
      yY = bY(2393);
    const pY = new URL(BY.o[VY.e.PRODUCTION]).origin;
    var ZY = bY(1418);

    function fY() {
      const YY = (0, qY.B)();
      return (0, HY.useEffect)((() => {
        const QY = vY.currentUrl.getSearchParam("code");
        vY.currentUrl.removeSearchParam("code"), null === QY && (console.error("No authorization code found in the URL"), window.close());
        const bY = {
          type: `oauth_authentication_${YY.providerName}`,
          code: QY
        };
        for (const YY of (HY = window.location.origin) === pY ? [HY, `https://${yY.c}`] : [HY]) {
          var lY;
          null === (lY = window.opener) || void 0 === lY || lY.postMessage(bY, YY)
        }
        var HY;
        setTimeout((() => {
          window.close()
        }), 1e3)
      })), (0, ZY.jsx)("div", {
        className: "AuthCallback",
        children: (0, ZY.jsx)(lY.d, {
          showFace: !0,
          loading: !0
        })
      })
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);