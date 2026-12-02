export const id = 147;
export const ids = [147];
export const modules = {
  8046: (UU, oU, yU) => {
    yU.r(oU), yU.d(oU, {
      default: () => hU
    });
    var qU = yU(1812),
      RU = yU(68),
      DU = yU(116),
      VU = yU(1877),
      kU = yU(1479),
      MU = yU(390),
      ZU = yU(770);
    const nU = new URL(kU.k[MU.e.PRODUCTION]).origin;
    var TU = yU(1548);

    function hU() {
      const UU = (0, VU.x)();
      return (0, RU.useEffect)((() => {
        const oU = DU.currentUrl.getSearchParam("code");
        DU.currentUrl.removeSearchParam("code"), null === oU && (console.error("No authorization code found in the URL"), window.close());
        const yU = {
          type: `oauth_authentication_${UU.providerName}`,
          code: oU
        };
        for (const UU of (RU = window.location.origin) === nU ? [RU, `https://${ZU.c}`] : [RU]) {
          var qU;
          null === (qU = window.opener) || void 0 === qU || qU.postMessage(yU, UU)
        }
        var RU;
        setTimeout((() => {
          window.close()
        }), 1e3)
      })), (0, TU.jsx)("div", {
        className: "AuthCallback",
        children: (0, TU.jsx)(qU.b, {
          showFace: !0,
          loading: !0
        })
      })
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);