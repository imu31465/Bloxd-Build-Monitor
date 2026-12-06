export const id = 149;
export const ids = [149];
export const modules = {
  8471: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      default: () => Ds
    });
    var ks = ts(1778),
      os = ts(49),
      Es = ts(100),
      Ps = ts(1853),
      Os = ts(389),
      zs = ts(392),
      hs = ts(994);
    const ps = new URL(Os.u[zs.b.PRODUCTION]).origin;
    var xs = ts(1516);

    function Ds() {
      const ss = (0, Ps.z)();
      return (0, os.useEffect)((() => {
        const Cs = Es.currentUrl.getSearchParam("code");
        Es.currentUrl.removeSearchParam("code"), null === Cs && (console.error("No authorization code found in the URL"), window.close());
        const ts = {
          type: `oauth_authentication_${ss.providerName}`,
          code: Cs
        };
        for (const ss of (os = window.location.origin) === ps ? [os, `https://${hs.b}`] : [os]) {
          var ks;
          null === (ks = window.opener) || void 0 === ks || ks.postMessage(ts, ss)
        }
        var os;
        setTimeout((() => {
          window.close()
        }), 1e3)
      })), (0, xs.jsx)("div", {
        className: "AuthCallback",
        children: (0, xs.jsx)(ks.b, {
          showFace: !0,
          loading: !0
        })
      })
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);