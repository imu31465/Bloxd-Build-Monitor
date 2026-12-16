export const id = 183;
export const ids = [183];
export const modules = {
  9805: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      default: () => kI
    });
    var pI = iI(2021),
      rI = iI(66),
      mI = iI(121),
      EI = iI(2089),
      gI = iI(448),
      wI = iI(453),
      MI = iI(2513);
    const uI = new URL(gI.k[wI.e.PRODUCTION]).origin;
    var xI = iI(1453);

    function kI() {
      const II = (0, EI.A)();
      return (0, rI.useEffect)((() => {
        const JI = mI.currentUrl.getSearchParam("code");
        mI.currentUrl.removeSearchParam("code"), null === JI && (console.error("No authorization code found in the URL"), window.close());
        const iI = {
          type: `oauth_authentication_${II.providerName}`,
          code: JI
        };
        for (const II of (rI = window.location.origin) === uI ? [rI, `https://${MI.d}`] : [rI]) {
          var pI;
          null === (pI = window.opener) || void 0 === pI || pI.postMessage(iI, II)
        }
        var rI;
        setTimeout((() => {
          window.close()
        }), 1e3)
      })), (0, xI.jsx)("div", {
        className: "AuthCallback",
        children: (0, xI.jsx)(pI.d, {
          showFace: !0,
          loading: !0
        })
      })
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);