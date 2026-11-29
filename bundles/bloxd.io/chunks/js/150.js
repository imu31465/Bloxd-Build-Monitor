export const id = 150;
export const ids = [150];
export const modules = {
  7519: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      default: () => hX
    });
    var fX = CX(1479),
      aX = CX(58),
      nX = CX(115),
      AX = CX(1676),
      oX = CX(1317),
      iX = CX(381),
      LX = CX(710);
    const cX = new URL(oX.m[iX.d.PRODUCTION]).origin;
    var dX = CX(1373);

    function hX() {
      const XX = (0, AX.x)();
      return (0, aX.useEffect)((() => {
        const RX = nX.currentUrl.getSearchParam("code");
        nX.currentUrl.removeSearchParam("code"), null === RX && (console.error("No authorization code found in the URL"), window.close());
        const CX = {
          type: `oauth_authentication_${XX.providerName}`,
          code: RX
        };
        for (const XX of (aX = window.location.origin) === cX ? [aX, `https://${LX.b}`] : [aX]) {
          var fX;
          null === (fX = window.opener) || void 0 === fX || fX.postMessage(CX, XX)
        }
        var aX;
        setTimeout((() => {
          window.close()
        }), 1e3)
      })), (0, dX.jsx)("div", {
        className: "AuthCallback",
        children: (0, dX.jsx)(fX.c, {
          showFace: !0,
          loading: !0
        })
      })
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);