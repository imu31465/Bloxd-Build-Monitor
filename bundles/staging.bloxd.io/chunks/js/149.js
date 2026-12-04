export const id = 149;
export const ids = [149];
export const modules = {
  8258: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      default: () => ds
    });
    var Ps = qs(1796),
      as = qs(60),
      Ys = qs(103),
      bs = qs(1867),
      gs = qs(429),
      vs = qs(436),
      Fs = qs(1048);
    const zs = new URL(gs.q[vs.d.PRODUCTION]).origin;
    var Xs = qs(1552);

    function ds() {
      const ss = (0, bs.G)();
      return (0, as.useEffect)((() => {
        const Ms = Ys.currentUrl.getSearchParam("code");
        Ys.currentUrl.removeSearchParam("code"), null === Ms && (console.error("No authorization code found in the URL"), window.close());
        const qs = {
          type: `oauth_authentication_${ss.providerName}`,
          code: Ms
        };
        for (const ss of (as = window.location.origin) === zs ? [as, `https://${Fs.e}`] : [as]) {
          var Ps;
          null === (Ps = window.opener) || void 0 === Ps || Ps.postMessage(qs, ss)
        }
        var as;
        setTimeout((() => {
          window.close()
        }), 1e3)
      })), (0, Xs.jsx)("div", {
        className: "AuthCallback",
        children: (0, Xs.jsx)(Ps.c, {
          showFace: !0,
          loading: !0
        })
      })
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);