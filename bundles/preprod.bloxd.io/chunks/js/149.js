export const id = 149;
export const ids = [149];
export const modules = {
  8306: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      default: () => cI
    });
    var WI = sI(1845),
      QI = sI(73),
      TI = sI(133),
      eI = sI(1934),
      gI = sI(1504),
      MI = sI(406),
      OI = sI(777);
    const lI = new URL(gI.l[MI.e.PRODUCTION]).origin;
    var AI = sI(1575);

    function cI() {
      const II = (0, eI.E)();
      return (0, QI.useEffect)((() => {
        const RI = TI.currentUrl.getSearchParam("code");
        TI.currentUrl.removeSearchParam("code"), null === RI && (console.error("No authorization code found in the URL"), window.close());
        const sI = {
          type: `oauth_authentication_${II.providerName}`,
          code: RI
        };
        for (const II of (QI = window.location.origin) === lI ? [QI, `https://${OI.b}`] : [QI]) {
          var WI;
          null === (WI = window.opener) || void 0 === WI || WI.postMessage(sI, II)
        }
        var QI;
        setTimeout((() => {
          window.close()
        }), 1e3)
      })), (0, AI.jsx)("div", {
        className: "AuthCallback",
        children: (0, AI.jsx)(WI.b, {
          showFace: !0,
          loading: !0
        })
      })
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);