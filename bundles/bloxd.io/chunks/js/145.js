export const id = 145;
export const ids = [145];
export const modules = {
  7713: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      default: () => as
    });
    var Ts = fs(1491),
      ws = fs(53),
      Ds = fs(106),
      Ks = fs(1685),
      ls = fs(1310),
      Fs = fs(340),
      vs = fs(676);
    const Us = new URL(ls.j[Fs.c.PRODUCTION]).origin;
    var Hs = fs(1357);

    function as() {
      const ss = (0, Ks.B)();
      return (0, ws.useEffect)((() => {
        const Qs = Ds.currentUrl.getSearchParam("code");
        Ds.currentUrl.removeSearchParam("code"), null === Qs && (console.error("No authorization code found in the URL"), window.close());
        const fs = {
          type: `oauth_authentication_${ss.providerName}`,
          code: Qs
        };
        for (const ss of (ws = window.location.origin) === Us ? [ws, `https://${vs.e}`] : [ws]) {
          var Ts;
          null === (Ts = window.opener) || void 0 === Ts || Ts.postMessage(fs, ss)
        }
        var ws;
        setTimeout((() => {
          window.close()
        }), 1e3)
      })), (0, Hs.jsx)("div", {
        className: "AuthCallback",
        children: (0, Hs.jsx)(Ts.c, {
          showFace: !0,
          loading: !0
        })
      })
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);