export const id = 148;
export const ids = [148];
export const modules = {
  7900: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      default: () => gF
    });
    var HF = pF(1545),
      oF = pF(51),
      vF = pF(95),
      WF = pF(1742),
      tF = pF(1354),
      KF = pF(344),
      zF = pF(691);
    const CF = new URL(tF.p[KF.b.PRODUCTION]).origin;
    var qF = pF(1429);

    function gF() {
      const FF = (0, WF.v)();
      return (0, oF.useEffect)((() => {
        const jF = vF.currentUrl.getSearchParam("code");
        vF.currentUrl.removeSearchParam("code"), null === jF && (console.error("No authorization code found in the URL"), window.close());
        const pF = {
          type: `oauth_authentication_${FF.providerName}`,
          code: jF
        };
        for (const FF of (oF = window.location.origin) === CF ? [oF, `https://${zF.c}`] : [oF]) {
          var HF;
          null === (HF = window.opener) || void 0 === HF || HF.postMessage(pF, FF)
        }
        var oF;
        setTimeout((() => {
          window.close()
        }), 1e3)
      })), (0, qF.jsx)("div", {
        className: "AuthCallback",
        children: (0, qF.jsx)(HF.b, {
          showFace: !0,
          loading: !0
        })
      })
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);