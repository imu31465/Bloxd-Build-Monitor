export const id = 168;
export const ids = [168];
export const modules = {
  9094: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      default: () => VO
    });
    var kO = EO(1772),
      LO = EO(58),
      zO = EO(104),
      nO = EO(1836),
      dO = EO(395),
      BO = EO(399),
      HO = EO(2264);
    const QO = new URL(dO.q[BO.d.PRODUCTION]).origin;
    var hO = EO(1265);

    function VO() {
      const OO = (0, nO.z)();
      return (0, LO.useEffect)((() => {
        const yO = zO.currentUrl.getSearchParam("code");
        zO.currentUrl.removeSearchParam("code"), null === yO && (console.error("No authorization code found in the URL"), window.close());
        const EO = {
          type: `oauth_authentication_${OO.providerName}`,
          code: yO
        };
        for (const OO of (LO = window.location.origin) === QO ? [LO, `https://${HO.b}`] : [LO]) {
          var kO;
          null === (kO = window.opener) || void 0 === kO || kO.postMessage(EO, OO)
        }
        var LO;
        setTimeout((() => {
          window.close()
        }), 1e3)
      })), (0, hO.jsx)("div", {
        className: "AuthCallback",
        children: (0, hO.jsx)(kO.d, {
          showFace: !0,
          loading: !0
        })
      })
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);