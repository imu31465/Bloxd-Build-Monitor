export const id = 145;
export const ids = [145];
export const modules = {
  7777: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      default: () => hC
    });
    var oC = lC(1572),
      aC = lC(81),
      PC = lC(137),
      AC = lC(1767),
      KC = lC(1361),
      LC = lC(368),
      vC = lC(728);
    const bC = new URL(KC.r[LC.b.PRODUCTION]).origin;
    var cC = lC(1431);

    function hC() {
      const CC = (0, AC.z)();
      return (0, aC.useEffect)((() => {
        const DC = PC.currentUrl.getSearchParam("code");
        PC.currentUrl.removeSearchParam("code"), null === DC && (console.error("No authorization code found in the URL"), window.close());
        const lC = {
          type: `oauth_authentication_${CC.providerName}`,
          code: DC
        };
        for (const CC of (aC = window.location.origin) === bC ? [aC, `https://${vC.c}`] : [aC]) {
          var oC;
          null === (oC = window.opener) || void 0 === oC || oC.postMessage(lC, CC)
        }
        var aC;
        setTimeout((() => {
          window.close()
        }), 1e3)
      })), (0, cC.jsx)("div", {
        className: "AuthCallback",
        children: (0, cC.jsx)(oC.e, {
          showFace: !0,
          loading: !0
        })
      })
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);