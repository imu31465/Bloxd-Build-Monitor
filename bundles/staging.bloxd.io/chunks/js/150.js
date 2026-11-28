export const id = 150;
export const ids = [150];
export const modules = {
  7618: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      default: () => SJ
    });
    var eJ = cJ(1400),
      sJ = cJ(45),
      nJ = cJ(90),
      WJ = cJ(1623),
      PJ = cJ(1250),
      xJ = cJ(365),
      FJ = cJ(676);
    const iJ = new URL(PJ.r[xJ.b.PRODUCTION]).origin;
    var hJ = cJ(1317);

    function SJ() {
      const JJ = (0, WJ.y)();
      return (0, sJ.useEffect)((() => {
        const ZJ = nJ.currentUrl.getSearchParam("code");
        nJ.currentUrl.removeSearchParam("code"), null === ZJ && (console.error("No authorization code found in the URL"), window.close());
        const cJ = {
          type: `oauth_authentication_${JJ.providerName}`,
          code: ZJ
        };
        for (const JJ of (sJ = window.location.origin) === iJ ? [sJ, `https://${FJ.c}`] : [sJ]) {
          var eJ;
          null === (eJ = window.opener) || void 0 === eJ || eJ.postMessage(cJ, JJ)
        }
        var sJ;
        setTimeout((() => {
          window.close()
        }), 1e3)
      })), (0, hJ.jsx)("div", {
        className: "AuthCallback",
        children: (0, hJ.jsx)(eJ.d, {
          showFace: !0,
          loading: !0
        })
      })
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);