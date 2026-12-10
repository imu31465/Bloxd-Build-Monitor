export const id = 155;
export const ids = [155];
export const modules = {
  8793: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      default: () => Ps
    });
    var us = Gs(1749),
      ns = Gs(67),
      cs = Gs(110),
      Es = Gs(1826),
      Ks = Gs(401),
      bs = Gs(405),
      os = Gs(987);
    const Zs = new URL(Ks.l[bs.d.PRODUCTION]).origin;
    var Us = Gs(1481);

    function Ps() {
      const ss = (0, Es.y)();
      return (0, ns.useEffect)((() => {
        const ws = cs.currentUrl.getSearchParam("code");
        cs.currentUrl.removeSearchParam("code"), null === ws && (console.error("No authorization code found in the URL"), window.close());
        const Gs = {
          type: `oauth_authentication_${ss.providerName}`,
          code: ws
        };
        for (const ss of (ns = window.location.origin) === Zs ? [ns, `https://${os.e}`] : [ns]) {
          var us;
          null === (us = window.opener) || void 0 === us || us.postMessage(Gs, ss)
        }
        var ns;
        setTimeout((() => {
          window.close()
        }), 1e3)
      })), (0, Us.jsx)("div", {
        className: "AuthCallback",
        children: (0, Us.jsx)(us.d, {
          showFace: !0,
          loading: !0
        })
      })
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);