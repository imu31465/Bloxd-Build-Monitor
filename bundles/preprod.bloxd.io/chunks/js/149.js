export const id = 149;
export const ids = [149];
export const modules = {
  8365: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      default: () => kF
    });
    var KF = IF(1722),
      sF = IF(83),
      AF = IF(128),
      uF = IF(1786),
      iF = IF(435),
      bF = IF(440),
      oF = IF(1032);
    const rF = new URL(iF.l[bF.d.PRODUCTION]).origin;
    var GF = IF(1490);

    function kF() {
      const FF = (0, uF.E)();
      return (0, sF.useEffect)((() => {
        const cF = AF.currentUrl.getSearchParam("code");
        AF.currentUrl.removeSearchParam("code"), null === cF && (console.error("No authorization code found in the URL"), window.close());
        const IF = {
          type: `oauth_authentication_${FF.providerName}`,
          code: cF
        };
        for (const FF of (sF = window.location.origin) === rF ? [sF, `https://${oF.e}`] : [sF]) {
          var KF;
          null === (KF = window.opener) || void 0 === KF || KF.postMessage(IF, FF)
        }
        var sF;
        setTimeout((() => {
          window.close()
        }), 1e3)
      })), (0, GF.jsx)("div", {
        className: "AuthCallback",
        children: (0, GF.jsx)(KF.b, {
          showFace: !0,
          loading: !0
        })
      })
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);