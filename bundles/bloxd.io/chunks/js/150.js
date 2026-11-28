export const id = 150;
export const ids = [150];
export const modules = {
  7510: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      default: () => pt
    });
    var dt = bt(1427),
      qt = bt(44),
      Kt = bt(87),
      Wt = bt(1616),
      Dt = bt(1254),
      Qt = bt(331),
      Ct = bt(670);
    const Jt = new URL(Dt.i[Qt.e.PRODUCTION]).origin;
    var Vt = bt(1317);

    function pt() {
      const tt = (0, Wt.C)();
      return (0, qt.useEffect)((() => {
        const jt = Kt.currentUrl.getSearchParam("code");
        Kt.currentUrl.removeSearchParam("code"), null === jt && (console.error("No authorization code found in the URL"), window.close());
        const bt = {
          type: `oauth_authentication_${tt.providerName}`,
          code: jt
        };
        for (const tt of (qt = window.location.origin) === Jt ? [qt, `https://${Ct.e}`] : [qt]) {
          var dt;
          null === (dt = window.opener) || void 0 === dt || dt.postMessage(bt, tt)
        }
        var qt;
        setTimeout((() => {
          window.close()
        }), 1e3)
      })), (0, Vt.jsx)("div", {
        className: "AuthCallback",
        children: (0, Vt.jsx)(dt.b, {
          showFace: !0,
          loading: !0
        })
      })
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);