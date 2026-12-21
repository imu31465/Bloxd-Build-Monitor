export const id = 193;
export const ids = [193];
export const modules = {
  10057: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      default: () => Ck
    });
    var rk = jk(1982),
      Yk = jk(76),
      Qk = jk(132),
      wk = jk(2044),
      Tk = jk(454),
      ck = jk(460),
      yk = jk(2471);
    const Uk = new URL(Tk.l[ck.c.PRODUCTION]).origin;
    var Ak = jk(1413);

    function Ck() {
      const kk = (0, wk.E)();
      return (0, Yk.useEffect)((() => {
        const Rk = Qk.currentUrl.getSearchParam("code");
        Qk.currentUrl.removeSearchParam("code"), null === Rk && (console.error("No authorization code found in the URL"), window.close());
        const jk = {
          type: `oauth_authentication_${kk.providerName}`,
          code: Rk
        };
        for (const kk of (Yk = window.location.origin) === Uk ? [Yk, `https://${yk.d}`] : [Yk]) {
          var rk;
          null === (rk = window.opener) || void 0 === rk || rk.postMessage(jk, kk)
        }
        var Yk;
        setTimeout((() => {
          window.close()
        }), 1e3)
      })), (0, Ak.jsx)("div", {
        className: "AuthCallback",
        children: (0, Ak.jsx)(rk.c, {
          showFace: !0,
          loading: !0
        })
      })
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);