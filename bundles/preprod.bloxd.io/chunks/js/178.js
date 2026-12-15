export const id = 178;
export const ids = [178];
export const modules = {
  9415: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      default: () => tD
    });
    var kD = FD(1875),
      sD = FD(66),
      UD = FD(121),
      xD = FD(1952),
      dD = FD(412),
      uD = FD(414),
      pD = FD(2578);
    const zD = new URL(dD.n[uD.e.PRODUCTION]).origin;
    var jD = FD(1349);

    function tD() {
      const DD = (0, xD.u)();
      return (0, sD.useEffect)((() => {
        const JD = UD.currentUrl.getSearchParam("code");
        UD.currentUrl.removeSearchParam("code"), null === JD && (console.error("No authorization code found in the URL"), window.close());
        const FD = {
          type: `oauth_authentication_${DD.providerName}`,
          code: JD
        };
        for (const DD of (sD = window.location.origin) === zD ? [sD, `https://${pD.d}`] : [sD]) {
          var kD;
          null === (kD = window.opener) || void 0 === kD || kD.postMessage(FD, DD)
        }
        var sD;
        setTimeout((() => {
          window.close()
        }), 1e3)
      })), (0, jD.jsx)("div", {
        className: "AuthCallback",
        children: (0, jD.jsx)(kD.c, {
          showFace: !0,
          loading: !0
        })
      })
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);