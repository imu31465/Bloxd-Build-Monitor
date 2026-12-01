export const id = 148;
export const ids = [148];
export const modules = {
  7753: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      default: () => ke
    });
    var Be = Pe(1576),
      fe = Pe(59),
      Ee = Pe(121),
      Ne = Pe(1780),
      Qe = Pe(1400),
      Fe = Pe(340),
      ge = Pe(696);
    const Ue = new URL(Qe.o[Fe.c.PRODUCTION]).origin;
    var Ke = Pe(1456);

    function ke() {
      const ee = (0, Ne.A)();
      return (0, fe.useEffect)((() => {
        const Me = Ee.currentUrl.getSearchParam("code");
        Ee.currentUrl.removeSearchParam("code"), null === Me && (console.error("No authorization code found in the URL"), window.close());
        const Pe = {
          type: `oauth_authentication_${ee.providerName}`,
          code: Me
        };
        for (const ee of (fe = window.location.origin) === Ue ? [fe, `https://${ge.c}`] : [fe]) {
          var Be;
          null === (Be = window.opener) || void 0 === Be || Be.postMessage(Pe, ee)
        }
        var fe;
        setTimeout((() => {
          window.close()
        }), 1e3)
      })), (0, Ke.jsx)("div", {
        className: "AuthCallback",
        children: (0, Ke.jsx)(Be.d, {
          showFace: !0,
          loading: !0
        })
      })
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);