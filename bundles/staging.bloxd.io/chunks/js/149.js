export const id = 149;
export const ids = [149];
export const modules = {
  8323: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      default: () => Ks
    });
    var fs = xs(1787),
      Bs = xs(66),
      Gs = xs(131),
      Ys = xs(1861),
      Xs = xs(443),
      rs = xs(447),
      Es = xs(1015);
    const qs = new URL(Xs.o[rs.e.PRODUCTION]).origin;
    var Ns = xs(1518);

    function Ks() {
      const ss = (0, Ys.G)();
      return (0, Bs.useEffect)((() => {
        const ds = Gs.currentUrl.getSearchParam("code");
        Gs.currentUrl.removeSearchParam("code"), null === ds && (console.error("No authorization code found in the URL"), window.close());
        const xs = {
          type: `oauth_authentication_${ss.providerName}`,
          code: ds
        };
        for (const ss of (Bs = window.location.origin) === qs ? [Bs, `https://${Es.b}`] : [Bs]) {
          var fs;
          null === (fs = window.opener) || void 0 === fs || fs.postMessage(xs, ss)
        }
        var Bs;
        setTimeout((() => {
          window.close()
        }), 1e3)
      })), (0, Ns.jsx)("div", {
        className: "AuthCallback",
        children: (0, Ns.jsx)(fs.d, {
          showFace: !0,
          loading: !0
        })
      })
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);