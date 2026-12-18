export const id = 193;
export const ids = [193];
export const modules = {
  10166: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      default: () => Re
    });
    var Me = Ne(1982),
      qe = Ne(64),
      ye = Ne(114),
      Ye = Ne(2034),
      te = Ne(445),
      le = Ne(449),
      se = Ne(2488);
    const Qe = new URL(te.o[le.c.PRODUCTION]).origin;
    var xe = Ne(1411);

    function Re() {
      const ee = (0, Ye.C)();
      return (0, qe.useEffect)((() => {
        const Pe = ye.currentUrl.getSearchParam("code");
        ye.currentUrl.removeSearchParam("code"), null === Pe && (console.error("No authorization code found in the URL"), window.close());
        const Ne = {
          type: `oauth_authentication_${ee.providerName}`,
          code: Pe
        };
        for (const ee of (qe = window.location.origin) === Qe ? [qe, `https://${se.e}`] : [qe]) {
          var Me;
          null === (Me = window.opener) || void 0 === Me || Me.postMessage(Ne, ee)
        }
        var qe;
        setTimeout((() => {
          window.close()
        }), 1e3)
      })), (0, xe.jsx)("div", {
        className: "AuthCallback",
        children: (0, xe.jsx)(Me.b, {
          showFace: !0,
          loading: !0
        })
      })
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);