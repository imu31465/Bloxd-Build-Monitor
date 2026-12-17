export const id = 193;
export const ids = [193];
export const modules = {
  9996: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      default: () => gO
    });
    var TO = MO(1951),
      SO = MO(63),
      HO = MO(102),
      IO = MO(2014),
      uO = MO(374),
      kO = MO(383),
      aO = MO(2444);
    const QO = new URL(uO.m[kO.e.PRODUCTION]).origin;
    var LO = MO(1386);

    function gO() {
      const OO = (0, IO.z)();
      return (0, SO.useEffect)((() => {
        const DO = HO.currentUrl.getSearchParam("code");
        HO.currentUrl.removeSearchParam("code"), null === DO && (console.error("No authorization code found in the URL"), window.close());
        const MO = {
          type: `oauth_authentication_${OO.providerName}`,
          code: DO
        };
        for (const OO of (SO = window.location.origin) === QO ? [SO, `https://${aO.e}`] : [SO]) {
          var TO;
          null === (TO = window.opener) || void 0 === TO || TO.postMessage(MO, OO)
        }
        var SO;
        setTimeout((() => {
          window.close()
        }), 1e3)
      })), (0, LO.jsx)("div", {
        className: "AuthCallback",
        children: (0, LO.jsx)(TO.c, {
          showFace: !0,
          loading: !0
        })
      })
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);