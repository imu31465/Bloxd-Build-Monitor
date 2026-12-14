export const id = 168;
export const ids = [168];
export const modules = {
  9209: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      default: () => bp
    });
    var Zp = gp(1962),
      Tp = gp(64),
      zp = gp(120),
      Op = gp(2030),
      Dp = gp(430),
      ap = gp(432),
      Bp = gp(2453);
    const Ip = new URL(Dp.r[ap.e.PRODUCTION]).origin;
    var lp = gp(1620);

    function bp() {
      const pp = (0, Op.x)();
      return (0, Tp.useEffect)((() => {
        const op = zp.currentUrl.getSearchParam("code");
        zp.currentUrl.removeSearchParam("code"), null === op && (console.error("No authorization code found in the URL"), window.close());
        const gp = {
          type: `oauth_authentication_${pp.providerName}`,
          code: op
        };
        for (const pp of (Tp = window.location.origin) === Ip ? [Tp, `https://${Bp.d}`] : [Tp]) {
          var Zp;
          null === (Zp = window.opener) || void 0 === Zp || Zp.postMessage(gp, pp)
        }
        var Tp;
        setTimeout((() => {
          window.close()
        }), 1e3)
      })), (0, lp.jsx)("div", {
        className: "AuthCallback",
        children: (0, lp.jsx)(Zp.d, {
          showFace: !0,
          loading: !0
        })
      })
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);